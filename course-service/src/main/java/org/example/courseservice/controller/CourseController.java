package org.example.courseservice.controller;



import org.example.courseservice.entity.Course;
import org.example.courseservice.repository.CourseRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/courses")
@RequiredArgsConstructor
public class CourseController {

    private final CourseRepository repo;

    @PostMapping
    public Course create(@RequestBody Course course) {
        return repo.save(course);
    }

    @GetMapping
    public List<Course> getAll() {
        return repo.findAll();
    }

    @GetMapping("/{id}")
    public Course getOne(@PathVariable Long id) {
        return repo.findById(id).orElseThrow();
    }

    @GetMapping("/teacher/{teacherId}")
    public List<Course> getByTeacher(@PathVariable Long teacherId) {
        return repo.findByTeacherId(teacherId);
    }
}