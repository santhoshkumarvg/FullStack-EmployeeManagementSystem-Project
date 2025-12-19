        
        // 1. Configuration
        // This URL must match your Spring Boot Controller's @RequestMapping
        const API_URL = "http://localhost:8080/api/employees";

        // 2. Event Listeners
        document.addEventListener('DOMContentLoaded', () => {
            loadEmployees();
        });

        document.getElementById('employeeForm').addEventListener('submit', async (e) => {
            e.preventDefault();
            addEmployee();
        });

        // 3. Functions

        // FETCH: Get all employees from Backend
        async function loadEmployees() {
            try {
                const response = await fetch(API_URL);
                if (!response.ok) throw new Error("Failed to fetch employees");
                
                const employees = await response.json();
                renderTable(employees);
            } catch (error) {
                console.error("Error loading employees:", error);
                showMessage("Error: Could not connect to the backend. Is Spring Boot running?", "error");
            }
        }

        // RENDER: Update the HTML table
        function renderTable(employees) {
            const tableBody = document.getElementById("employeeTableBody");
            tableBody.innerHTML = ""; // Clear existing rows

            if (employees.length === 0) {
                tableBody.innerHTML = '<tr><td colspan="6" style="text-align:center;">No employees found.</td></tr>';
                return;
            }

            employees.forEach(emp => {
                const row = document.createElement("tr");
                row.innerHTML = `
                    <td>${emp.firstName}</td> 
                    <td>${emp.lastName}</td>
                    <td>${emp.email}</td>
                    <td><span style="padding: 3px 8px; background: #e1ecf4; color: #2c3e50; border-radius: 4px; font-size: 0.9em;">${emp.department}</span></td>
                    <td>${emp.salary.toLocaleString()}</td>
                    <td>${emp.hireDate}</td>
                    <td>
                        <button class="btn btn-delete" onclick="deleteEmployee(${emp.id})">Delete</button>
                    </td>
                `;
                tableBody.appendChild(row);
            });
        }

        // POST: Add a new employee
        async function addEmployee() {
            // Gather form data
            const employeeData = {
                firstName: document.getElementById("firstName").value,
                lastName: document.getElementById("lastName").value,
                email: document.getElementById("email").value,
                department: document.getElementById("department").value,
                salary: parseFloat(document.getElementById("salary").value),
                hireDate: document.getElementById("hireDate").value
            };

            try {
                const response = await fetch(API_URL, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(employeeData)
                });

                if (response.ok) {
                    showMessage("Employee added successfully!", "success");
                    document.getElementById("employeeForm").reset(); // Clear form
                    loadEmployees(); // Refresh list
                } else {
                    throw new Error("Failed to save employee");
                }
            } catch (error) {
                console.error("Error adding employee:", error);
                showMessage("Error saving data. Check console for details.", "error");
            }
        }

        // DELETE: Remove an employee by ID
        async function deleteEmployee(id) {
            if (!confirm("Are you sure you want to delete this employee?")) return;

            try {
                const response = await fetch(`${API_URL}/${id}`, {
                    method: "DELETE"
                });

                if (response.ok) {
                    showMessage("Employee deleted successfully.", "success");
                    loadEmployees(); // Refresh list
                } else {
                    throw new Error("Failed to delete");
                }
            } catch (error) {
                console.error("Error deleting:", error);
                showMessage("Error deleting employee.", "error");
            }
        }

        // Utility: Show success/error messages
        function showMessage(text, type) {
            const msgDiv = document.getElementById("message");
            msgDiv.innerText = text;
            msgDiv.className = type; // 'success' or 'error' class
            msgDiv.style.display = "block";
            
            // Hide after 3 seconds
            setTimeout(() => {
                msgDiv.style.display = "none";
            }, 5000);
        }