package com.example.template_backend.services;

import com.example.template_backend.dto.RegisterRequestDTO;
import com.example.template_backend.model.Customer;
import com.example.template_backend.repository.CustomerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.authority.AuthorityUtils;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService implements UserDetailsService {

    @Autowired
    private CustomerRepository customerRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    public Boolean register(RegisterRequestDTO requestDTO){
        if (this.customerRepository.existsByEmail(requestDTO.getEmail())){
            return false;
        }

        Customer customer = new Customer();
        customer.setEmail(requestDTO.getEmail());
        customer.setPassword(passwordEncoder.encode(requestDTO.getPassword()));
        customer.setUsername(requestDTO.getUsername());

        customerRepository.save(customer);
        return true;
    }

    @Override
    public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {
        Customer customer = this.customerRepository.findByEmail(email)
                .orElseThrow(() -> new UsernameNotFoundException("User not found: " + email));
        return new User(customer.getEmail(), customer.getPassword(), AuthorityUtils.NO_AUTHORITIES);
    }
}
