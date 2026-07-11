package com.example.template_backend.controller;

import com.example.template_backend.model.Customer;
import com.example.template_backend.repository.CustomerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/customer")
public class CustomerController {

    @Autowired
    private CustomerRepository customerRepository;

    @GetMapping("/findAll")
    public ResponseEntity<List<Customer>> getAllCustomer(){
        List<Customer> customerList = this.customerRepository.findAll();
        return ResponseEntity.ok(customerList);
    }

}
