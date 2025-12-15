package org.example.courseservice.controller;

import lombok.RequiredArgsConstructor;
import org.example.courseservice.entity.Course;
import org.example.courseservice.entity.Video;
import org.example.courseservice.repository.CourseRepository;
import org.example.courseservice.repository.VideoRepository;
import org.example.courseservice.service.YoutubeVideoService;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/api/videos")
@RequiredArgsConstructor
public class VideoController {

    private final VideoRepository videoRepository;
    private final CourseRepository courseRepository;
    private final YoutubeVideoService youtubeVideoService;

    // 🔹 1️⃣ Récupérer les infos YouTube
    @GetMapping("/youtube/{videoId}")
    public String getYoutubeData(@PathVariable String videoId) {
        return youtubeVideoService.getVideoInfo(videoId);
    }

    // 🔹 2️⃣ Ajouter une vidéo et l’attacher à un cours
    @PostMapping
    public Video addVideoToCourse(@RequestParam Long courseId, @RequestBody Video video) {
        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new RuntimeException("Course not found"));

        video.setCourse(course);
        return videoRepository.save(video);
    }

    // 🔹 3️⃣ Récupérer toutes les vidéos d’un cours
    @GetMapping("/course/{courseId}")
    public Iterable<Video> getVideosByCourse(@PathVariable Long courseId) {
        return videoRepository.findByCourseId(courseId);
    }
}