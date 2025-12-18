import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService } from '../services/authService';
import { courseService } from '../services/courseService';
import { teacherService } from '../services/teacherService';
import Button from '../components/Button';
import './DashboardPage.css'; // Reuse dashboard styles

const TeacherDashboard = () => {
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [teacher, setTeacher] = useState(null);
    const [showCreateForm, setShowCreateForm] = useState(false);
    const [newCourse, setNewCourse] = useState({ title: '', description: '', category: '' });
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
        <div className="dashboard-page container" style={{ paddingTop: '100px' }}>
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-gradient">Teacher Dashboard</h1>
                <Button variant="primary" onClick={() => setShowCreateForm(!showCreateForm)}>
                    {showCreateForm ? 'Cancel' : 'Create New Course'}
                </Button>
            </div>

            {showCreateForm && (
                <div className="glass-panel p-8 mb-8 animate-fade-in">
                    <h2 className="text-xl mb-4">Create Course</h2>
                    <form onSubmit={handleCreateCourse} className="space-y-4">
                        <div>
                            <label className="block mb-2">Title</label>
                            <input
                                type="text"
                                className="w-full p-2 rounded bg-white/10 border border-white/20 text-white"
                                value={newCourse.title}
                                onChange={e => setNewCourse({ ...newCourse, title: e.target.value })}
                                required
                            />
                        </div>
                        <div>
                            <label className="block mb-2">Category</label>
                            <input
                                type="text"
                                className="w-full p-2 rounded bg-white/10 border border-white/20 text-white"
                                value={newCourse.category}
                                onChange={e => setNewCourse({ ...newCourse, category: e.target.value })}
                                required
                            />
                        </div>
                        <div>
                            <label className="block mb-2">Description</label>
                            <textarea
                                className="w-full p-2 rounded bg-white/10 border border-white/20 text-white"
                                value={newCourse.description}
                                onChange={e => setNewCourse({ ...newCourse, description: e.target.value })}
                                required
                            />
                        </div>
                        <Button variant="primary" type="submit">Create Course</Button>
                    </form>
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {courses.map(course => (
                    <div key={course.id} className="glass-panel p-6">
                        <h3 className="text-xl font-bold mb-2">{course.title}</h3>
                        <p className="text-muted mb-4">{course.category}</p>
                        <div className="flex justify-between items-center">
                            <span className="text-sm text-muted">{course.videos ? course.videos.length : 0} Videos</span>
                            <div className="flex gap-2">
                                <Button variant="outline" size="sm" onClick={() => navigate(`/teacher/course/${course.id}`)}>
                                    Manage
                                </Button>
                                <Button variant="ghost" size="sm" className="text-red-400" onClick={() => handleDeleteCourse(course.id)}>
                                    Delete
                                </Button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TeacherDashboard;
