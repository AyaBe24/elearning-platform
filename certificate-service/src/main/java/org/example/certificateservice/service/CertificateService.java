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
public class CertificateService {

    private final StudentClient studentClient;
    private final CourseClient courseClient;
    private final EnrollmentClient enrollmentClient;
    private final PdfGenerator pdfGenerator;
    private final EmailService emailService;
    private final CertificateRepository certificateRepository;

    public Certificate createCertificate(Long studentId, Long courseId) {

        // Récupérer le DTO étudiant et vérifier qu'il n'est pas nul
        StudentDTO student = studentClient.getStudent(studentId);
        if (student == null || student.getName() == null || student.getName().isBlank()) {
            throw new RuntimeException("Le nom de l'étudiant est manquant ou invalide !");
        }

        // Récupérer le DTO cours et vérifier qu'il n'est pas nul
        CourseDTO course = courseClient.getCourse(courseId);
        if (course == null || course.getTitle() == null || course.getTitle().isBlank()) {
            throw new RuntimeException("Le titre du cours est manquant ou invalide !");
        }

        // Vérifier l'inscription via l'enrollmentClient
        enrollmentClient.checkEnrollment(studentId, courseId);

        // Générer le chemin PDF
        String pdfPath = pdfGenerator.generateCertificate(student.getName(), course.getTitle());

        Certificate certificate = Certificate.builder()
                .studentId(studentId)
                .courseId(courseId)
                .pdfPath(pdfPath)
                .issuedAt(new Date())
                .build();

        Certificate saved = certificateRepository.save(certificate);

        // Envoyer le certificat par email
        emailService.sendCertificate(
                student.getEmail(),
                student.getName(),
                course.getTitle(),
                pdfPath
        );

        return saved;
    }
}
