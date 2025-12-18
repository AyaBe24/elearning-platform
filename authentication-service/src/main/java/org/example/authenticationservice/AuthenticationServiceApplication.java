package org.example.authenticationservice;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class AuthenticationServiceApplication {

    public static void main(String[] args) {
        SpringApplication.run(AuthenticationServiceApplication.class, args);
    }

    @org.springframework.context.annotation.Bean
    public org.springframework.boot.CommandLineRunner commandLineRunner(
            org.example.authenticationservice.repository.UserRepository userRepository,
            org.springframework.security.crypto.password.PasswordEncoder passwordEncoder) {
        return args -> {
            if (userRepository.findByEmail("admin@test.com").isEmpty()) {
                var admin = org.example.authenticationservice.entity.User.builder()
                        .email("admin@test.com")
                        .password(passwordEncoder.encode("admin123"))
                        .role(org.example.authenticationservice.entity.Role.ADMIN)
                        .build();
                userRepository.save(admin);
                System.out.println("Default Admin created: admin@test.com / admin123");
            }
        };
    }
}
