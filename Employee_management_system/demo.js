 window.onload = function(){
    showEnrolledStudents();
    };

    
function showEnrolledStudents(){
    fetch("http://localhost:8080/api/employees") //API End point
    .then((response) => response.json()) //Http response into json object
    .then((employees) => {
        const dataTable = document.getElementById("employeeTableBody")

        employees.forEach(employee => {
            var row = `<tr>
            <td>${employee.first_name}</td>
            <td>${employee.last_name}</td>
            <td>${employee.email}</td>
            <td>${employee.department}</td>
            <td>${employee.salary}</td>
            <td>${employee.hire_date}</td>
            </tr>`

            dataTable.innerHTML+=row;
        });
    });
}