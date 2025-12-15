package org.example.certificateservice.feign;

import org.example.certificateservice.dto.EnrollmentDTO;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@FeignClient(name = "enrollment-service")
public interface EnrollmentClient {

    @GetMapping("/enrollments/check/{studentId}/{courseId}")
    EnrollmentDTO checkEnrollment(
            @PathVariable("studentId") Long studentId,
            @PathVariable("courseId") Long courseId
    );
}
