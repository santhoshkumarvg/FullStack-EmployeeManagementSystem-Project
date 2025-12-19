package com.ems.EmployeeManagementSystem.service;

import com.ems.EmployeeManagementSystem.model.Employee;
import com.ems.EmployeeManagementSystem.repository.EmployeeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class EmployeeService {
    @Autowired
    EmployeeRepository employeerepository;

    public List<Employee> getAllEmployee() {
        return employeerepository.findAll();
    }

    public Employee getSingleEmployeeData(long id) {
        return employeerepository.findById(id).orElse(new Employee());
    }


    public void addEmployee(Employee employee) {
        employeerepository.save(employee);
    }


    public Employee updateEmployee(long id, Employee employeeDetails) {
        return employeerepository.save(employeeDetails);
    }

    public void deleteEmployee(long id) {
        employeerepository.deleteById(id);
    }

//    public void addEmployee1(String firstName, String lastName, String email, String department, double salary, String hireDate) {
//        Employee employee = new Employee(firstName,lastName,email,department,salary,hireDate);
//        employeerepository.save(employee);
//    }
}
