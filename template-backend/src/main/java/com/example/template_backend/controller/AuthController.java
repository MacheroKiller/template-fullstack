package com.example.template_backend.controller;

import com.example.template_backend.Auth.config.JwtConfig;
import com.example.template_backend.dto.LoginRequestDTO;
import com.example.template_backend.dto.RegisterRequestDTO;
import com.example.template_backend.services.AuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private AuthService authService;

    @Autowired
    private JwtConfig jwtUtil;

    @Autowired
    private AuthenticationManager authenticationManager;

    @PostMapping("/register")
    public ResponseEntity<Boolean> register(@RequestBody RegisterRequestDTO requestDTO){
        Boolean result = this.authService.register(requestDTO);
        return result ? new ResponseEntity<Boolean>(true, HttpStatus.OK) :
                new ResponseEntity<Boolean>(false, HttpStatus.CONFLICT);

    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequestDTO loginRequestDTO){
        try{
            authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(loginRequestDTO.getEmail(), loginRequestDTO.getPassword())
            );

            UserDetails userDetails = this.authService.loadUserByUsername(loginRequestDTO.getEmail());
            String token = jwtUtil.generateToken(userDetails);
            return ResponseEntity.ok(Map.of("token", token));
        } catch (BadCredentialsException e){
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid credentials");
        }
    }
}
