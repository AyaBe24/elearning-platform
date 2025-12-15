package org.example.enrollementservice.controller;


import org.example.enrollementservice.dto.EnrollmentResponse;
import org.example.enrollementservice.entity.Enrollment;
import org.example.enrollementservice.service.EnrollmentService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/enrollments")
@RequiredArgsConstructor
public class EnrollmentController {

    private final EnrollmentService enrollmentService;

    @PostMapping("/add")
    public Enrollment enroll(
            @RequestParam Long studentId,
            @RequestParam Long courseId
    ) {
        return enrollmentService.enrollStudent(studentId, courseId);
    }

    @GetMapping("/student/{id}")
    public List<Enrollment> getByStudent(@PathVariable Long id) {
        return enrollmentService.getEnrollmentsByStudent(id);
    }
    @GetMapping("/check/{studentId}/{courseId}")
    public EnrollmentResponse checkEnrollment(@PathVariable Long studentId, @PathVariable Long courseId) {
        Enrollment enrollment = enrollmentService.findEnrollmentByStudentIdAndCourseId(studentId, courseId);
        if (enrollment == null) {
            return null;  // ou lance une exception HTTP 404 si tu préfères
        }
        // Transformer l'entité Enrollment en EnrollmentResponse DTO
        return EnrollmentResponse.builder()
                .id(enrollment.getId())
                .studentId(enrollment.getStudentId())
                .courseId(enrollment.getCourseId())
                .status(enrollment.getStatus())
                .enrolledAt(enrollment.getEnrolledAt())
                .build();
    }


    @GetMapping("/course/{id}")
    public List<Enrollment> getByCourse(@PathVariable Long id) {
        return enrollmentService.getEnrollmentsByCourse(id);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        enrollmentService.deleteEnrollment(id);
    }

    @GetMapping
    public List<Enrollment> getAll() {
        return enrollmentService.getAll();
    }
}