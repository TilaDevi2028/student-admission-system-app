function addStudent(){

    let clipno = document.getElementById("clipno").value;
    let name = document.getElementById("name").value;
    let roll = document.getElementById("roll").value;
    let department = document.getElementById("department").value;
    let semester = document.getElementById("semester").value;
    let phone = document.getElementById("phone").value;
    let date = document.getElementById("date").value;
    let fees = document.getElementById("fees").value;
    let feesCollected = document.getElementById("feesCollected").value;
    let hostel = document.getElementById("hostel").value;

    if(clipno === "" || name === "" || roll === "" || department === "" || semester === "" || phone === "" || date === "" || fees === ""){
        alert("Please fill all fields");
        return;
    }

    let table = document.getElementById("studentList");

    let row = table.insertRow();

    row.insertCell(0).innerHTML = clipno;
    row.insertCell(1).innerHTML = name;
    row.insertCell(2).innerHTML = roll;
    row.insertCell(3).innerHTML = department;
    row.insertCell(4).innerHTML = semester;
    row.insertCell(5).innerHTML = phone;
    row.insertCell(6).innerHTML = date;
    row.insertCell(7).innerHTML = fees;
    row.insertCell(8).innerHTML = feesCollected;
    row.insertCell(9).innerHTML = hostel;

    row.insertCell(10).innerHTML =
    '<button class="deleteBtn" onclick="deleteStudent(this)">Delete</button>';

    document.getElementById("clipno").value = "";
    document.getElementById("name").value = "";
    document.getElementById("roll").value = "";
    document.getElementById("department").value = "";
    document.getElementById("semester").value = "";
    document.getElementById("phone").value = "";
    document.getElementById("date").value = "";
    document.getElementById("fees").value = "";
}

function deleteStudent(button){
    let row = button.parentNode.parentNode;
    row.remove();
}

function searchStudent(){

    let input = document.getElementById("search").value.toLowerCase();

    let table = document.getElementById("studentList");

    let rows = table.getElementsByTagName("tr");

    for(let i = 0; i < rows.length; i++){

        let text = rows[i].innerText.toLowerCase();

        if(text.includes(input)){
            rows[i].style.display = "";
        }
        else{
            rows[i].style.display = "none";
        }
    }
}