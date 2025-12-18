import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './DashboardPage.css';
import { enrollmentService } from '../services/enrollmentService';
import { studentService } from '../services/studentService';
import { authService } from '../services/authService';
import { courseService } from '../services/courseService';
import { certificateService } from '../services/certificateService';
import CourseCard from '../components/CourseCard';
import Button from '../components/Button';

const DashboardPage = () => {
    const [enrolledCourses, setEnrolledCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [certLoading, setCertLoading] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        loadDashboard();
    }, []);

    const loadDashboard = async () => {
        const user = authService.getCurrentUser();
        if (!user) {
            navigate('/login');
            return;
        }

        try {
            const student = await studentService.getStudentByEmail(user.sub);
            if (!student) {
                setLoading(false);
                return;
            }

            const enrollments = await enrollmentService.getEnrollmentsByStudent(student.id);
            const coursesPromises = enrollments.map(enrollment =>
                courseService.getCourseById(enrollment.courseId)
            );

            const coursesData = await Promise.all(coursesPromises);
            setEnrolledCourses(coursesData);

        } catch (error) {
            console.error("Failed to load dashboard", error);
        } finally {
            setLoading(false);
        }
    };

    const handleGetCertificate = async (courseId) => {
        setCertLoading(courseId);
        try {
            const user = authService.getCurrentUser();
            const student = await studentService.getStudentByEmail(user.sub);

            await certificateService.generateCertificate(student.id, courseId);
            alert("Certificate generated and sent to your email!");
        } catch (error) {
            console.error("Failed to generate certificate", error);
            alert("Failed to generate certificate. Please try again later.");
        } finally {
            setCertLoading(null);
        }
    };

    const handleUnenroll = async (courseId) => {
        if (!window.confirm("Are you sure you want to unenroll from this course?")) return;

        try {
            const user = authService.getCurrentUser();
            const student = await studentService.getStudentByEmail(user.sub);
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
                        <div key={course.id} className="relative group flex flex-col">
                            <CourseCard
                                {...course}
                                isEnrolled={true}
                            />
                            <div className="mt-4 px-4 pb-4">
                                <Button
                                    variant="outline"
                                    className="w-full"
                                    onClick={() => handleGetCertificate(course.id)}
                                    disabled={certLoading === course.id}
                                >
                                    {certLoading === course.id ? 'Generating...' : 'Get Certificate'}
                                </Button>
                            </div>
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
