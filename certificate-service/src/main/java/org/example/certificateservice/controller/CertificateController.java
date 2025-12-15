package org.example.certificateservice.controller;


import org.example.certificateservice.entity.Certificate;
import org.example.certificateservice.service.CertificateService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/certificates")
@RequiredArgsConstructor
public class CertificateController {

    private final CertificateService certificateService;

    @PostMapping("/generate")
    public Certificate generate(@RequestParam Long studentId,
                                @RequestParam Long courseId) {
        return certificateService.createCertificate(studentId, courseId);
    }
}