import React, { useEffect, useState } from 'react';
import './DashboardPage.css';
import { enrollmentService } from '../services/enrollmentService';
import { studentService } from '../services/studentService';
import { authService } from '../services/authService';
import { courseService } from '../services/courseService';
import CourseCard from '../components/CourseCard';
import { useNavigate } from 'react-router-dom';

const DashboardPage = () => {
    const [enrolledCourses, setEnrolledCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        loadDashboard();
    }, []);

    const loadDashboard = async () => {
        const user = authService.getCurrentUser();
        console.log("Dashboard: Current User", user);
        if (!user) {
            navigate('/login');
            return;
        }

        try {
            // 1. Get Student
            console.log("Dashboard: Fetching student for email", user.sub);
            const student = await studentService.getStudentByEmail(user.sub);
            console.log("Dashboard: Fetched student", student);

            if (!student) {
                console.error("Student not found");
                setLoading(false);
                return;
            }

            // 2. Get Enrollments
            console.log("Dashboard: Fetching enrollments for student ID", student.id);
            const enrollments = await enrollmentService.getEnrollmentsByStudent(student.id);
            console.log("Dashboard: Fetched enrollments", enrollments);

            // 3. Get Course Details for each enrollment
            const coursesPromises = enrollments.map(enrollment =>
                courseService.getCourseById(enrollment.courseId)
            );

            const coursesData = await Promise.all(coursesPromises);
            console.log("Dashboard: Fetched courses details", coursesData);
            setEnrolledCourses(coursesData);

        } catch (error) {
            console.error("Failed to load dashboard", error);
        } finally {
            setLoading(false);
        }
    };

    const handleUnenroll = async (courseId) => {
        if (!window.confirm("Are you sure you want to unenroll from this course?")) return;

        try {
            const user = authService.getCurrentUser();
            const student = await studentService.getStudentByEmail(user.sub);

            // We need the enrollment ID, not just course ID. 
            // Ideally backend should support delete by studentId + courseId, or we fetch enrollment first.
            // Let's fetch enrollment first.
            const enrollment = await enrollmentService.checkEnrollment(student.id, courseId);

            if (enrollment) {
                await enrollmentService.deleteEnrollment(enrollment.id);
                setEnrolledCourses(enrolledCourses.filter(c => c.id !== courseId));
            }
        } catch (error) {
            console.error("Failed to unenroll", error);
            alert("Failed to unenroll");
        }
    };

    if (loading) return <div className="text-center mt-20">Loading dashboard...</div>;

    return (
        <div className="dashboard-page container" style={{ paddingTop: '100px' }}>
            <h1 className="text-gradient mb-8">My Dashboard</h1>

            {enrolledCourses.length === 0 ? (
                <div className="glass-panel p-8 text-center">
                    <p className="text-muted mb-4">You haven't enrolled in any courses yet.</p>
                    <button onClick={() => navigate('/courses')} className="btn btn-primary">Browse Courses</button>
                </div>
            ) : (
                <div className="courses-grid">
                    {enrolledCourses.map(course => (
                        <div key={course.id} className="relative group">
                            <CourseCard
                                {...course}
                                isEnrolled={true}
                            />
                            <button
                                onClick={() => handleUnenroll(course.id)}
                                className="absolute top-2 right-2 bg-red-500/80 hover:bg-red-600 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                                title="Unenroll"
                            >
                                ✕
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};
export default DashboardPage;
