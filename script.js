let totalUnits = 0;
let totalGradePoints = 0;

const courseList = document.getElementById("courseList");
const totalUnitsEl = document.getElementById("totalUnits");
const totalPointsEl = document.getElementById("totalPoints");
const cgpaEl = document.getElementById("cgpa");
const classEl = document.getElementById("classification");

/* ---------- Load Saved Data ---------- */

window.onload = function () {
    loadData();

    const themeBtn = document.getElementById("themeBtn");

    if(localStorage.getItem("theme") === "dark"){
        document.body.classList.add("dark");
        themeBtn.innerHTML="☀ Light Mode";
    }

    themeBtn.onclick = function(){

        document.body.classList.toggle("dark");

        if(document.body.classList.contains("dark")){
            localStorage.setItem("theme","dark");
            themeBtn.innerHTML="☀ Light Mode";
        }else{
            localStorage.setItem("theme","light");
            themeBtn.innerHTML="🌙 Dark Mode";
        }

    };

};


/* ---------- Add Course ---------- */

function addCourse(){

    const courseName=document.getElementById("courseName").value.trim();
    const unit=Number(document.getElementById("unit").value);
    const grade=document.getElementById("grade");

    if(courseName==="" || unit<=0 || grade.value===""){
        alert("Please complete all fields.");
        return;
    }

    const point=Number(grade.value);
    const gradeLetter=grade.options[grade.selectedIndex].text;
    const totalPoint=unit*point;

    totalUnits+=unit;
    totalGradePoints+=totalPoint;

    const row=document.createElement("tr");

    row.innerHTML=`
        <td>${courseName}</td>
        <td>${unit}</td>
        <td>${gradeLetter}</td>
        <td>${totalPoint}</td>
        <td>
            <button onclick="deleteCourse(this,${unit},${totalPoint})">
            🗑
            </button>
        </td>
    `;

    courseList.appendChild(row);

    updateResult();

    saveData();

    document.getElementById("courseName").value="";
    document.getElementById("unit").value="";
    document.getElementById("grade").value="";
}

/* ---------- Delete ---------- */

function deleteCourse(button,unit,point){

    button.parentElement.parentElement.remove();

    totalUnits-=unit;
    totalGradePoints-=point;

    updateResult();

    saveData();

}

/* ---------- Update ---------- */

function updateResult(){

    totalUnitsEl.textContent=totalUnits;
    totalPointsEl.textContent=totalGradePoints;

    let cgpa=0;

    if(totalUnits>0){
        cgpa=(totalGradePoints/totalUnits);
    }

    cgpaEl.textContent=cgpa.toFixed(2);

    if(cgpa>=4.50){
        classEl.textContent="🏆 First Class";
    }else if(cgpa>=3.50){
        classEl.textContent="🥈 Second Class Upper";
    }else if(cgpa>=2.40){
        classEl.textContent="🥉 Second Class Lower";
    }else if(cgpa>=1.50){
        classEl.textContent="📘 Third Class";
    }else if(cgpa>0){
        classEl.textContent="⚠ Pass";
    }else{
        classEl.textContent="-";
    }

}

/* ---------- Reset ---------- */

function resetCalculator(){

    if(!confirm("Reset everything?")) return;

    totalUnits=0;
    totalGradePoints=0;

    courseList.innerHTML="";

    document.getElementById("courseName").value="";
    document.getElementById("unit").value="";
    document.getElementById("grade").value="";

    updateResult();

    localStorage.removeItem("cgpaData");

}

/* ---------- Save ---------- */

function saveData(){

    localStorage.setItem("cgpaData",JSON.stringify({

        table:courseList.innerHTML,
        units:totalUnits,
        points:totalGradePoints

    }));

}

/* ---------- Load ---------- */

function loadData(){

    const data=JSON.parse(localStorage.getItem("cgpaData"));

    if(!data) return;

    courseList.innerHTML=data.table;

    totalUnits=data.units;
    totalGradePoints=data.points;

    updateResult();

}

/* ---------- Export ---------- */

function exportPDF(){

    window.print();

}