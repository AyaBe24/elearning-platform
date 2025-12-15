package org.example.certificateservice.dto;



import lombok.Data;

@Data
public class CertificateRequest {
    private Long studentId;
    private Long courseId;
}