package org.example.authenticationservice.service;

import org.example.authenticationservice.dto.LoginRequest;
import org.example.authenticationservice.dto.RegisterRequest;
import org.example.authenticationservice.dto.AuthResponse;
import org.example.authenticationservice.entity.Role;
import org.example.authenticationservice.entity.User;
import org.example.authenticationservice.repository.UserRepository;
import org.example.authenticationservice.security.JwtService;
import lombok.RequiredArgsConstructor;

import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
@lombok.extern.slf4j.Slf4j
public class AuthService {

    private final UserRepository userRepository;
    private final JwtService jwtService;
    private final org.springframework.security.crypto.password.PasswordEncoder passwordEncoder;
    private final org.springframework.security.authentication.AuthenticationManager authenticationManager;

    public AuthResponse register(RegisterRequest request) {
        log.info("Registering user with email: {}", request.getEmail());

        // Early check to avoid DB unique constraint violation and provide a clear response
        if (userRepository.findByEmail(request.getEmail()).isPresent()) {
            log.warn("User with email {} already exists.", request.getEmail());
            throw new RuntimeException("User with email " + request.getEmail() + " already exists.");
        }

        Role userRole = Role.STUDENT;
        if (request.getRole() != null) {
            try {
                userRole = Role.valueOf(request.getRole().toUpperCase());
            } catch (IllegalArgumentException e) {
                log.warn("Invalid role: {}. Defaulting to STUDENT.", request.getRole());
            }
        }

        User user = User.builder()
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .role(userRole)
                .build();

        userRepository.save(user);

        log.info("User registered successfully");

        return new AuthResponse(jwtService.generateToken(user));
    }

    public AuthResponse login(LoginRequest request) {
        log.info("Attempting login for email: {}", request.getEmail());

        try {
            authenticationManager.authenticate(
                    new org.springframework.security.authentication.UsernamePasswordAuthenticationToken(
                            request.getEmail(),
                            request.getPassword()));
            log.info("Authentication successful for email: {}", request.getEmail());
        } catch (Exception e) {
            log.error("Authentication failed for email: {}", request.getEmail(), e);
            // DEBUG: Check if user exists and what the password looks like
            userRepository.findByEmail(request.getEmail()).ifPresentOrElse(
                    u -> {
                        log.info("DEBUG: User found. Role: {}, Password Hash: '{}'", u.getRole(), u.getPassword());
                        boolean matches = passwordEncoder.matches(request.getPassword(), u.getPassword());
                        log.info("DEBUG: Password match check: {}", matches);
                    },
                    () -> log.info("DEBUG: User NOT found in database."));
            throw e;
        }

        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("User not found"));

        log.info("User found in DB. Stored password hash: {}", user.getPassword());

        return new AuthResponse(jwtService.generateToken(user));
    }
}