package org.example.certificateservice.service;

import org.example.certificateservice.dto.*;
import org.example.certificateservice.entity.Certificate;
import org.example.certificateservice.feign.CourseClient;
import org.example.certificateservice.feign.EnrollmentClient;
import org.example.certificateservice.feign.StudentClient;
import org.example.certificateservice.repository.CertificateRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.Date;

@Service
@RequiredArgsConstructor
@lombok.extern.slf4j.Slf4j
public class CertificateService {

    private final StudentClient studentClient;
    private final CourseClient courseClient;
    private final EnrollmentClient enrollmentClient;
    private final PdfGenerator pdfGenerator;
    private final EmailService emailService;
    private final CertificateRepository certificateRepository;

    public Certificate createCertificate(Long studentId, Long courseId) {
        log.info("Creating certificate for studentId: {} and courseId: {}", studentId, courseId);

        // Récupérer le DTO étudiant et vérifier qu'il n'est pas nul
        StudentDTO student = studentClient.getStudent(studentId);
        if (student == null || student.getName() == null || student.getName().isBlank()) {
            log.error("Student not found or name is missing for ID: {}", studentId);
            throw new RuntimeException("Le nom de l'étudiant est manquant ou invalide !");
        }

        // Récupérer le DTO cours et vérifier qu'il n'est pas nul
        CourseDTO course = courseClient.getCourse(courseId);
        if (course == null || course.getTitle() == null || course.getTitle().isBlank()) {
            log.error("Course not found or title is missing for ID: {}", courseId);
            throw new RuntimeException("Le titre du cours est manquant ou invalide !");
        }

        // Vérifier l'inscription via l'enrollmentClient
        log.info("Checking enrollment for studentId: {} and courseId: {}", studentId, courseId);
        EnrollmentDTO enrollment = enrollmentClient.checkEnrollment(studentId, courseId);
        if (enrollment == null) {
            log.warn("Student {} is not enrolled in course {}", studentId, courseId);
            throw new RuntimeException("L'étudiant n'est pas inscrit à ce cours !");
        }

        // Générer le chemin PDF
        log.info("Generating PDF for student: {} and course: {}", student.getName(), course.getTitle());
        String pdfPath = pdfGenerator.generateCertificate(student.getName(), course.getTitle());

        Certificate certificate = Certificate.builder()
                .studentId(studentId)
                .courseId(courseId)
                .pdfPath(pdfPath)
                .issuedAt(new Date())
                .build();

        Certificate saved = certificateRepository.save(certificate);
        log.info("Certificate saved with ID: {}", saved.getId());

        // Envoyer le certificat par email
        try {
            log.info("Sending certificate email to: {}", student.getEmail());
            emailService.sendCertificate(
                    student.getEmail(),
                    student.getName(),
                    course.getTitle(),
                    pdfPath);
            log.info("Email sent successfully");
        } catch (Exception e) {
            log.error("Failed to send certificate email", e);
            // On ne bloque pas la réponse si l'email échoue
        }

        return saved;
    }
}
