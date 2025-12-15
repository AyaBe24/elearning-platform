package org.example.enrollementservice.service;



import org.example.enrollementservice.entity.Enrollment;
import org.example.enrollementservice.entity.EnrollmentStatus;
import org.example.enrollementservice.repository.EnrollmentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class EnrollmentService {

    private final EnrollmentRepository enrollmentRepository;

    // Enrôler un étudiant dans un cours
    public Enrollment enrollStudent(Long studentId, Long courseId) {

        // Vérifier si déjà inscrit
        if (enrollmentRepository.existsByStudentIdAndCourseId(studentId, courseId)) {
            throw new RuntimeException("Student already enrolled in this course");
        }

        Enrollment enrollment = Enrollment.builder()
                .studentId(studentId)
                .courseId(courseId)
                .enrolledAt(LocalDateTime.now())  // <-- ici tu mets la date/heure actuelle
                .status(EnrollmentStatus.ENROLLED)  // par exemple, selon ton enum
                .build();


        return enrollmentRepository.save(enrollment);
    }

    public Enrollment findEnrollmentByStudentIdAndCourseId(Long studentId, Long courseId) {
        // Implémente la logique ici, par ex. avec un repository Spring Data JPA:
        return enrollmentRepository.findByStudentIdAndCourseId(studentId, courseId).orElse(null);
    }

    // Récupérer toutes les inscriptions d’un étudiant
    public List<Enrollment> getEnrollmentsByStudent(Long studentId) {
        return enrollmentRepository.findByStudentId(studentId);
    }

    // Récupérer les inscriptions d'un cours
    public List<Enrollment> getEnrollmentsByCourse(Long courseId) {
        return enrollmentRepository.findByCourseId(courseId);
    }

    // Supprimer une inscription
    public void deleteEnrollment(Long enrollmentId) {
        enrollmentRepository.deleteById(enrollmentId);
    }

    // Récupérer tout
    public List<Enrollment> getAll() {
        return enrollmentRepository.findAll();
    }
}