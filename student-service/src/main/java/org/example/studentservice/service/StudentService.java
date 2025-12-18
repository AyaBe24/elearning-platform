package org.example.studentservice.service;

import org.example.studentservice.entity.Student;
import org.example.studentservice.repository.StudentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class StudentService {

    private final StudentRepository studentRepository;
    private final org.example.studentservice.client.AuthFeignClient authFeignClient;

    public Student createStudent(Student student) {
        // 1. Register user in Authentication Service
        try {
            authFeignClient.register(new org.example.studentservice.dto.RegisterRequest(
                    student.getEmail(),
                    student.getPassword(),
                    "STUDENT"));
        } catch (feign.FeignException.Conflict e) {
            // User already exists in Auth service.
            // This is acceptable if we are recovering from a state where Student DB was
            // lost but Auth DB persisted.
            // We proceed to create the Student profile.
            System.out.println("User already exists in Auth service. Proceeding to create Student profile.");
        } catch (feign.FeignException e) {
            // For other errors (e.g. 500), we should probably fail.
            // But if the error message contains "already exists", we can treat it as
            // Conflict (in case status isn't 409)
            if (e.contentUTF8().contains("already exists")) {
                System.out.println("User already exists in Auth service (detected via message). Proceeding.");
            } else {
                throw e;
            }
        }

        // 2. Save student profile
        // If student already exists in this DB, this save might fail with unique
        // constraint violation,
        // which is handled by GlobalExceptionHandler.
        return studentRepository.save(student);
    }

    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    public Student getStudentById(Long id) {
        return studentRepository.findById(id).orElse(null);
    }

    public Student getStudentByEmail(String email) {
        return studentRepository.findByEmail(email).orElse(null);
    }

    public void deleteStudent(Long id) {
        studentRepository.deleteById(id);
    }
}
