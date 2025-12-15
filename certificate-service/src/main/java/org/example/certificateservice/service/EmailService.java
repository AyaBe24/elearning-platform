package org.example.certificateservice.service;


import lombok.RequiredArgsConstructor;
import org.springframework.core.io.FileSystemResource;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;

import jakarta.mail.internet.MimeMessage;
import java.io.File;

@Service
@RequiredArgsConstructor
public class EmailService {

    private final JavaMailSender mailSender;

    public void sendCertificate(String to, String studentName, String courseName, String pdfPath) {
        try {
            MimeMessage message = mailSender.createMimeMessage();

            MimeMessageHelper helper =
                    new MimeMessageHelper(message, true);

            helper.setTo(to);
            helper.setSubject("Votre certificat - " + courseName);

            helper.setText(
                    "Bonjour " + studentName + ",\n\n" +
                            "Votre certificat du cours \"" + courseName + "\" est attaché.\n\n" +
                            "Cordialement,\nE-Learning Platform"
            );

            FileSystemResource file = new FileSystemResource(new File(pdfPath));
            helper.addAttachment("certificat.pdf", file);

            mailSender.send(message);

        } catch (Exception e) {
            throw new RuntimeException("Erreur lors de l'envoi de l'email", e);
        }
    }
}