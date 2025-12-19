import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService } from '../services/authService';
import { studentService } from '../services/studentService';
import { teacherService } from '../services/teacherService';
import Button from '../components/Button';
import { Users, Shield, GraduationCap, School, Trash2, CheckCircle } from 'lucide-react';
import './AdminDashboard.css';

const AdminDashboard = () => {
    const [students, setStudents] = useState([]);
    const [teachers, setTeachers] = useState([]);
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        const user = authService.getCurrentUser();
        if (!user || user.role !== 'ADMIN') {
            navigate('/login');
            return;
        }

        try {
            const studentsData = await studentService.getAllStudents();
            setStudents(studentsData);

            const teachersData = await teacherService.getAllTeachers();
            setTeachers(teachersData);

            const allUsers = await authService.getAllUsers();
            setUsers(allUsers);
        } catch (error) {
            console.error("Failed to load admin data", error);
        } finally {
            setLoading(false);
        }
    };

    const handleDeleteStudent = async (id) => {
        if (window.confirm('Are you sure you want to delete this student?')) {
            try {
                await studentService.deleteStudent(id);
                setStudents(students.filter(s => s.id !== id));
            } catch (error) {
                console.error("Failed to delete student", error);
                alert("Failed to delete student");
            }
        }
    };

    const handleDeleteTeacher = async (id) => {
        if (window.confirm('Are you sure you want to delete this teacher?')) {
            try {
                await teacherService.deleteTeacher(id);
                setTeachers(teachers.filter(t => t.id !== id));
            } catch (error) {
                console.error("Failed to delete teacher", error);
                alert("Failed to delete teacher");
            }
        }
    };

    const handleDeleteUser = async (id) => {
        if (window.confirm('Are you sure you want to delete this account? This will permanently remove their login credentials.')) {
            try {
                await authService.deleteUser(id);
                setUsers(users.filter(u => u.id !== id));
            } catch (error) {
                console.error("Failed to delete user", error);
                alert("Failed to delete user");
            }
        }
    };

    if (loading) return <div className="text-center mt-20">Loading...</div>;

    const stats = [
        { label: 'Total Users', value: users.length, icon: Users, color: '#6366f1', bg: 'rgba(99, 102, 241, 0.15)' },
        { label: 'Students', value: students.length, icon: GraduationCap, color: '#10b981', bg: 'rgba(16, 185, 129, 0.15)' },
        { label: 'Teachers', value: teachers.length, icon: School, color: '#ec4899', bg: 'rgba(236, 72, 153, 0.15)' }
    ];

    return (
        <div className="admin-dashboard container">
            <div className="dashboard-header-admin">
                <div>
                    <h1 className="text-gradient">Admin Dashboard</h1>
                    <p className="admin-welcome">System Overview & Management</p>
                </div>
                <div className="admin-badge">
                    <Shield size={16} />
                    <span>Administrator Access</span>
                </div>
            </div>

            {/* Stats Overview */}
            <div className="stats-grid-admin">
                {stats.map((stat, index) => (
                    <div key={index} className="stat-card glass-panel">
                        <div className="stat-icon" style={{ background: stat.bg }}>
                            <stat.icon size={24} style={{ color: stat.color }} />
                        </div>
                        <div className="stat-info">
                            <span className="stat-value">{stat.value}</span>
                            <span className="stat-label">{stat.label}</span>
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid-admin-lists">
                {/* All Accounts */}
                <div className="glass-panel admin-list-panel">
                    <div className="panel-header">
                        <h2>All Accounts</h2>
                        <span className="count-badge">{users.length}</span>
                    </div>
                    <div className="list-container">
                        {users.map(u => (
                            <div key={u.id} className="list-item">
                                <div className="item-info">
                                    <h4>{u.email}</h4>
                                    <span className={`role-badge ${u.role.toLowerCase()}`}>
                                        {u.role}
                                    </span>
                                </div>
                                {u.role !== 'ADMIN' && (
                                    <Button variant="ghost" size="sm" className="delete-btn-icon" onClick={() => handleDeleteUser(u.id)}>
                                        <Trash2 size={16} />
                                    </Button>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Students List */}
                <div className="glass-panel admin-list-panel">
                    <div className="panel-header">
                        <h2>Students</h2>
                        <span className="count-badge">{students.length}</span>
                    </div>
                    <div className="list-container">
                        {students.map(student => (
                            <div key={student.id} className="list-item">
                                <div className="item-info">
                                    <h4>{student.fullName}</h4>
                                    <span className="item-subtext">{student.email}</span>
                                </div>
                                <Button variant="ghost" size="sm" className="delete-btn-icon" onClick={() => handleDeleteStudent(student.id)}>
                                    <Trash2 size={16} />
                                </Button>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Teachers List */}
                <div className="glass-panel admin-list-panel">
                    <div className="panel-header">
                        <h2>Teachers</h2>
                        <span className="count-badge">{teachers.length}</span>
                    </div>
                    <div className="list-container">
                        {teachers.map(teacher => (
                            <div key={teacher.id} className="list-item">
                                <div className="item-info">
                                    <h4>{teacher.fullName}</h4>
                                    <span className="item-subtext">{teacher.email}</span>
                                    <div className="speciality-pill">{teacher.speciality}</div>
                                </div>
                                <Button variant="ghost" size="sm" className="delete-btn-icon" onClick={() => handleDeleteTeacher(teacher.id)}>
                                    <Trash2 size={16} />
                                </Button>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};
export default AdminDashboard;
