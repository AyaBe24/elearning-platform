package org.example.studentservice.repository;

import org.example.studentservice.entity.Student;
import org.springframework.data.jpa.repository.JpaRepository;

public interface StudentRepository extends JpaRepository<Student, Long> {
    java.util.Optional<Student> findByEmail(String email);
}
