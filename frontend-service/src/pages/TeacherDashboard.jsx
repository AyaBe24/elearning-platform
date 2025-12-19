import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService } from '../services/authService';
import { courseService } from '../services/courseService';
import { teacherService } from '../services/teacherService';
import { videoService } from '../services/videoService';
import Button from '../components/Button';
import Input from '../components/Input';
import { BookOpen, Video, Users, Plus, Edit, Trash2, TrendingUp } from 'lucide-react';
import './TeacherDashboard.css';

const TeacherDashboard = () => {
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [teacher, setTeacher] = useState(null);
    const [showCreateForm, setShowCreateForm] = useState(false);
    const [newCourse, setNewCourse] = useState({ title: '', description: '', category: '' });
    const [stats, setStats] = useState({ totalCourses: 0, totalVideos: 0, totalStudents: 0 });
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

        // Check role (assuming role is in token or we infer from success of fetching teacher profile)
        // Ideally token has role. Let's assume we can try to fetch teacher profile.
        try {
            const teacherProfile = await teacherService.getTeacherByEmail(user.sub);
            if (!teacherProfile) {
                // Not a teacher or not found
                alert("Access denied. Teacher profile not found.");
                navigate('/');
                return;
            }
            setTeacher(teacherProfile);

            const teacherCourses = await courseService.getCoursesByTeacher(teacherProfile.id);
            setCourses(teacherCourses);

            // Calculate statistics
            let totalVideos = 0;

            for (const course of teacherCourses) {
                // Get videos count
                try {
                    const videos = await videoService.getVideosByCourse(course.id);
                    totalVideos += videos.length;
                } catch (err) {
                    console.error(`Failed to get videos for course ${course.id}`, err);
                }
            }

            setStats({
                totalCourses: teacherCourses.length,
                totalVideos,
                totalStudents: 0 // Will be calculated if API supports it
            });
        } catch (error) {
            console.error("Failed to load teacher dashboard", error);
        } finally {
            setLoading(false);
        }
    };

    const handleCreateCourse = async (e) => {
        e.preventDefault();
        try {
            await courseService.createCourse({
                ...newCourse,
                teacherId: teacher.id
            });
            setShowCreateForm(false);
            setNewCourse({ title: '', description: '', category: '' });
            loadDashboard(); // Reload list
        } catch (error) {
            console.error("Failed to create course", error);
            alert("Failed to create course");
        }
    };

    const handleDeleteCourse = async (id) => {
        if (window.confirm('Are you sure you want to delete this course?')) {
            try {
                await courseService.deleteCourse(id);
                setCourses(courses.filter(c => c.id !== id));
            } catch (error) {
                console.error("Failed to delete course", error);
                alert("Failed to delete course");
            }
        }
    };

    if (loading) return <div className="text-center mt-20">Loading...</div>;

    return (
        <div className="teacher-dashboard container">
            <div className="dashboard-header">
                <div>
                    <h1 className="text-gradient">Teacher Dashboard</h1>
                    {teacher && (
                        <p className="teacher-welcome">Welcome back, {teacher.fullName}!</p>
                    )}
                </div>
                <Button variant="primary" onClick={() => setShowCreateForm(!showCreateForm)}>
                    <Plus size={18} style={{ marginRight: '0.5rem' }} />
                    {showCreateForm ? 'Cancel' : 'Create New Course'}
                </Button>
            </div>

            {/* Statistics Cards */}
            <div className="stats-grid">
                <div className="stat-card glass-panel">
                    <div className="stat-icon" style={{ background: 'rgba(124, 58, 237, 0.15)' }}>
                        <BookOpen size={24} style={{ color: 'var(--color-primary)' }} />
                    </div>
                    <div className="stat-content">
                        <div className="stat-value">{stats.totalCourses}</div>
                        <div className="stat-label">Total Courses</div>
                    </div>
                </div>

                <div className="stat-card glass-panel">
                    <div className="stat-icon" style={{ background: 'rgba(219, 39, 119, 0.15)' }}>
                        <Video size={24} style={{ color: 'var(--color-secondary)' }} />
                    </div>
                    <div className="stat-content">
                        <div className="stat-value">{stats.totalVideos}</div>
                        <div className="stat-label">Total Videos</div>
                    </div>
                </div>

                <div className="stat-card glass-panel">
                    <div className="stat-icon" style={{ background: 'rgba(16, 185, 129, 0.15)' }}>
                        <Users size={24} style={{ color: '#10b981' }} />
                    </div>
                    <div className="stat-content">
                        <div className="stat-value">{stats.totalStudents}</div>
                        <div className="stat-label">Total Students</div>
                    </div>
                </div>
            </div>

            {showCreateForm && (
                <div className="create-course-form glass-panel animate-fade-in">
                    <div className="form-header">
                        <h2>Create New Course</h2>
                        <p className="form-subtitle">Fill in the details to create your course</p>
                    </div>
                    <form onSubmit={handleCreateCourse}>
                        <Input
                            label="Title"
                            type="text"
                            value={newCourse.title}
                            onChange={e => setNewCourse({ ...newCourse, title: e.target.value })}
                            placeholder="Enter course title"
                            required
                        />
                        <Input
                            label="Category"
                            type="text"
                            value={newCourse.category}
                            onChange={e => setNewCourse({ ...newCourse, category: e.target.value })}
                            placeholder="e.g. Programming, Design, Business"
                            required
                        />
                        <div className="input-group">
                            <label className="input-label">Description</label>
                            <textarea
                                className="input-field"
                                rows="4"
                                value={newCourse.description}
                                onChange={e => setNewCourse({ ...newCourse, description: e.target.value })}
                                placeholder="Describe what students will learn in this course..."
                                style={{ minHeight: '120px', resize: 'vertical' }}
                                required
                            />
                        </div>
                        <Button variant="primary" type="submit" className="w-full mt-4">Create Course</Button>
                    </form>
                </div>
            )}

            {courses.length === 0 && !showCreateForm ? (
                <div className="empty-state glass-panel">
                    <BookOpen size={64} style={{ color: 'var(--color-text-muted)', marginBottom: '1.5rem', opacity: 0.5 }} />
                    <h3>No courses yet</h3>
                    <p>Create your first course to start teaching!</p>
                    <Button variant="primary" onClick={() => setShowCreateForm(true)} className="mt-4">
                        <Plus size={18} style={{ marginRight: '0.5rem' }} />
                        Create Your First Course
                    </Button>
                </div>
            ) : (
                <>
                    <div className="courses-section-header">
                        <h2>My Courses</h2>
                        <span className="courses-count">{courses.length} {courses.length === 1 ? 'course' : 'courses'}</span>
                    </div>
                    <div className="courses-grid">
                        {courses.map(course => (
                            <div key={course.id} className="course-card-teacher glass-panel">
                                <div className="course-card-header">
                                    <div className="course-icon-wrapper">
                                        <BookOpen size={20} />
                                    </div>
                                    <div className="course-main-info">
                                        <h3>{course.title}</h3>
                                        <p className="course-category">{course.category}</p>
                                    </div>
                                </div>

                                <p className="course-description">{course.description || 'No description provided.'}</p>

                                <div className="course-stats">
                                    <div className="course-stat-item">
                                        <Video size={16} />
                                        <span>{course.videos ? course.videos.length : 0} Videos</span>
                                    </div>
                                </div>

                                <div className="course-card-footer">
                                    <Button variant="outline" size="sm" onClick={() => navigate(`/teacher/course/${course.id}`)}>
                                        <Edit size={14} style={{ marginRight: '0.5rem' }} />
                                        Manage
                                    </Button>
                                    <Button variant="ghost" size="sm" className="delete-button" onClick={() => handleDeleteCourse(course.id)}>
                                        <Trash2 size={14} style={{ marginRight: '0.5rem' }} />
                                        Delete
                                    </Button>
                                </div>
                            </div>
                        ))}
                    </div>
                </>
            )}
        </div>
    );
};

export default TeacherDashboard;
