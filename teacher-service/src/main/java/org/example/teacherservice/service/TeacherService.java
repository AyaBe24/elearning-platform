package org.example.teacherservice.service;

import org.example.teacherservice.entity.Teacher;
import org.example.teacherservice.repository.TeacherRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class TeacherService {

    private final TeacherRepository teacherRepository;
    private final org.example.teacherservice.client.AuthFeignClient authFeignClient;

    public Teacher createTeacher(Teacher teacher) {
        // 1. Register user in Authentication Service
        try {
            authFeignClient.register(new org.example.teacherservice.dto.RegisterRequest(
                    teacher.getEmail(),
                    teacher.getPassword(),
                    "TEACHER"));
        } catch (feign.FeignException.Conflict e) {
            System.out.println("User already exists in Auth service. Proceeding to create Teacher profile.");
        } catch (feign.FeignException e) {
            if (e.contentUTF8().contains("already exists")) {
                System.out.println("User already exists in Auth service (detected via message). Proceeding.");
            } else {
                throw e;
            }
        }

        return teacherRepository.save(teacher);
    }

    public List<Teacher> getAllTeachers() {
        return teacherRepository.findAll();
    }

    public Teacher getTeacherById(Long id) {
        return teacherRepository.findById(id).orElse(null);
    }

    public void deleteTeacher(Long id) {
        teacherRepository.deleteById(id);
    }
}