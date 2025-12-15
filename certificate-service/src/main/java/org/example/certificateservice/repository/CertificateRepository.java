package org.example.certificateservice.repository;



import org.example.certificateservice.entity.Certificate;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CertificateRepository extends JpaRepository<Certificate, Long> {}