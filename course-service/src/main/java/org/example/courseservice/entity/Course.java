package org.example.courseservice.entity;

import jakarta.persistence.*;
import lombok.*;

import java.util.List;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Course {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;
    private String description;
    private String category;
    private String level; // Beginner, Intermediate, Advanced
    private String image; // URL to image

    private Long teacherId;

    @OneToMany(mappedBy = "course", cascade = CascadeType.ALL)
    private List<Video> videos;
}