package com.ems.EmployeeManagementSystem.controller;

import com.ems.EmployeeManagementSystem.model.Employee;
import com.ems.EmployeeManagementSystem.repository.EmployeeRepository;
import com.ems.EmployeeManagementSystem.service.EmployeeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@CrossOrigin(origins = "http://127.0.0.1:5500")
public class EmployeeController {

    @Autowired
    private EmployeeService employeeservice;

    @GetMapping("/api/employees")
    public List<Employee> getAllEmployee()
    {
        return employeeservice.getAllEmployee();
    }

    @GetMapping("/api/employees/{id}")
    public Employee getSingleEmployeeData(@PathVariable("id") long id)
    {
        return employeeservice.getSingleEmployeeData(id);
    }

    @PostMapping("/api/employees")
    public String addEmployee(@RequestBody Employee employee)
    {
        employeeservice.addEmployee(employee);
        return "Employee added successfully";
    }

//    @PostMapping("/api/employees")
//    public String addEmployee1(@RequestParam("firstName") String firstName,@RequestParam("lastName") String lastName,@RequestParam("email") String email,@RequestParam("department") String department,@RequestParam("salary") double salary,@RequestParam("hireDate") String hireDate)
//    {
//        employeeservice.addEmployee1(firstName,lastName,email,department,salary,hireDate);
//        return "Employee Added Successfully";
//    }
    @PutMapping("/api/employees/{id}")
    public ResponseEntity<Employee> updateEmployee(@PathVariable("id") long id, @RequestBody Employee employeeDetails)
    {
        Employee updatedEmployee = employeeservice.updateEmployee(id,employeeDetails);
        return ResponseEntity.ok(updatedEmployee);
    }
    @DeleteMapping("/api/employees/{id}")
    public String deleteEmployee(@PathVariable("id") long id)
    {
        employeeservice.deleteEmployee(id);
        return "deleted employee data";
    }
}
