import React, { useEffect, useState } from 'react';
import CourseCard from '../components/CourseCard';
import './CoursesPage.css';
import { courseService } from '../services/courseService';
import { enrollmentService } from '../services/enrollmentService';
import { studentService } from '../services/studentService';
import { authService } from '../services/authService';
import { useNavigate } from 'react-router-dom';

const CoursesPage = () => {
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [enrolling, setEnrolling] = useState(null); // Course ID being enrolled
    const navigate = useNavigate();

    const [enrolledCourseIds, setEnrolledCourseIds] = useState([]);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            const coursesData = await courseService.getAllCourses();
            setCourses(coursesData);

            const user = authService.getCurrentUser();
            if (user && user.role === 'STUDENT') {
                try {
                    const student = await studentService.getStudentByEmail(user.sub);
                    if (student) {
                        const enrollments = await enrollmentService.getEnrollmentsByStudent(student.id);
                        setEnrolledCourseIds(enrollments.map(e => e.courseId));
                    }
                } catch (err) {
                    console.error("Failed to load enrollments", err);
                }
            }
        } catch (error) {
            console.error("Failed to load data", error);
        } finally {
            setLoading(false);
        }
    };

    const handleEnroll = async (courseId) => {
        const user = authService.getCurrentUser();
        if (!user) {
            navigate('/login');
            return;
        }

        if (user.role !== 'STUDENT') {
            alert("Only students can enroll in courses. Please register as a student.");
            return;
        }

        setEnrolling(courseId);
        try {
            // 1. Get Student ID from Email
            let student;
            try {
                student = await studentService.getStudentByEmail(user.sub);
            } catch (err) {
                if (err.response && err.response.status === 404) {
                    alert("Student profile not found. Please register as a student.");
                    return;
                }
                throw err;
            }

            if (!student) {
                alert("Student profile not found. Please register as a student.");
                return;
            }

            // 2. Enroll
            await enrollmentService.enrollStudent(student.id, courseId);
            alert("Successfully enrolled!");
        } catch (error) {
            console.error("Enrollment failed", error);
            const message = error.response?.data?.message || error.response?.data?.message || "Enrollment failed. Please try again.";
            // Note: sometimes error.response.data is the message string itself, sometimes it's an object
            const displayMsg = typeof error.response?.data === 'string' ? error.response.data : message;
            alert(displayMsg);
        } finally {
            setEnrolling(null);
        }
    };

    if (loading) return <div className="text-center mt-20">Loading courses...</div>;

    return (
        <div className="courses-page container">
            <div className="page-header text-center mb-8">
                <h1 className="text-gradient">Explore Courses</h1>
                <p className="text-muted">Discover new skills and passions</p>
            </div>

            <div className="courses-grid">
                {courses.map(course => (
                    <CourseCard
                        key={course.id}
                        {...course}
                        onEnroll={() => handleEnroll(course.id)}
                        isEnrolling={enrolling === course.id}
                        isEnrolled={enrolledCourseIds.includes(course.id)}
                    />
                ))}
            </div>
        </div>
    );
};

export default CoursesPage;
