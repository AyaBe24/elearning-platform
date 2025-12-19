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
import { BookOpen, Award, Clock, GraduationCap, X, ChevronRight, PlayCircle } from 'lucide-react';

const DashboardPage = () => {
    const [enrolledCourses, setEnrolledCourses] = useState([]);
    const [student, setStudent] = useState(null);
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
            const studentData = await studentService.getStudentByEmail(user.sub);
            if (!studentData) {
                setLoading(false);
                return;
            }
            setStudent(studentData);

            const enrollments = await enrollmentService.getEnrollmentsByStudent(studentData.id);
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
            if (!student) return;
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

    const stats = {
        enrolled: enrolledCourses.length,
        completed: 0, // In a real app, calculate this
        hours: enrolledCourses.length * 12 // Mock data based on 12h per course
    };

    return (
        <div className="dashboard-page container">
            <div className="dashboard-header-student">
                <div>
                    <h1 className="text-gradient">My Learning</h1>
                    {student && <p className="welcome-text">Welcome back, {student.fullName}!</p>}
                </div>
                <Button variant="primary" onClick={() => navigate('/courses')}>
                    Browse Courses <ChevronRight size={18} style={{ marginLeft: '0.5rem' }} />
                </Button>
            </div>

            {/* Stats Grid */}
            <div className="stats-grid-student">
                <div className="stat-card glass-panel">
                    <div className="stat-icon" style={{ background: 'rgba(59, 130, 246, 0.15)' }}>
                        <BookOpen size={24} className="text-blue-400" style={{ color: '#60a5fa' }} />
                    </div>
                    <div className="stat-info">
                        <span className="stat-value">{stats.enrolled}</span>
                        <span className="stat-label">Courses In Progress</span>
                    </div>
                </div>
                <div className="stat-card glass-panel">
                    <div className="stat-icon" style={{ background: 'rgba(16, 185, 129, 0.15)' }}>
                        <Award size={24} className="text-green-400" style={{ color: '#34d399' }} />
                    </div>
                    <div className="stat-info">
                        <span className="stat-value">{stats.completed}</span>
                        <span className="stat-label">Certificates Earned</span>
                    </div>
                </div>
                <div className="stat-card glass-panel">
                    <div className="stat-icon" style={{ background: 'rgba(239, 68, 68, 0.15)' }}>
                        <Clock size={24} className="text-red-400" style={{ color: '#f87171' }} />
                    </div>
                    <div className="stat-info">
                        <span className="stat-value">{stats.hours}</span>
                        <span className="stat-label">Learning Hours</span>
                    </div>
                </div>
            </div>

            <h2 className="section-title">Enrolled Courses</h2>

            {enrolledCourses.length === 0 ? (
                <div className="empty-state glass-panel">
                    <GraduationCap size={64} style={{ color: 'var(--color-text-muted)', marginBottom: '1.5rem', opacity: 0.5 }} />
                    <h3>Start Your Journey</h3>
                    <p>You haven't enrolled in any courses yet. Browse our catalog to find your next skill.</p>
                    <Button variant="primary" onClick={() => navigate('/courses')} className="mt-6">
                        Explore Courses
                    </Button>
                </div>
            ) : (
                <div className="courses-grid">
                    {enrolledCourses.map(course => (
                        <div key={course.id} className="enrolled-course-card glass-panel group">
                            <CourseCard
                                {...course}
                                isEnrolled={true}
                            />

                            <button
                                onClick={() => handleUnenroll(course.id)}
                                className="unenroll-button"
                                title="Unenroll"
                            >
                                <X size={16} />
                            </button>

                            <div className="course-progress-actions">
                                <div className="progress-bar">
                                    <div className="progress-fill" style={{ width: '0%' }}></div>
                                </div>
                                <div className="progress-text">0% Complete</div>

                                <Button
                                    variant="outline"
                                    size="sm"
                                    className="w-full mt-4"
                                    onClick={() => handleGetCertificate(course.id)}
                                    disabled={certLoading === course.id}
                                >
                                    {certLoading === course.id ? 'Generating...' : 'Get Certificate'}
                                </Button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};
export default DashboardPage;
