package org.example.enrollementservice.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Enrollment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long studentId; // ID de l’étudiant
    private Long courseId;  // ID du cours

    // Date d'inscription avec type LocalDateTime (plus pratique que String)
    private LocalDateTime enrolledAt;

    // Enum pour le statut de l'inscription
    @Enumerated(EnumType.STRING)
    private EnrollmentStatus status;

    // Les getters et setters sont générés par Lombok (@Data)

    // Si tu veux tu peux ajouter des méthodes personnalisées, mais pas obligatoire ici
}
