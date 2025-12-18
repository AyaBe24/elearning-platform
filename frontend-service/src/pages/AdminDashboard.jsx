import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService } from '../services/authService';
import { studentService } from '../services/studentService';
import { teacherService } from '../services/teacherService';
import Button from '../components/Button';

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

    return (
        <div className="container" style={{ paddingTop: '100px' }}>
            <h1 className="text-gradient mb-8">Admin Dashboard</h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* All Accounts */}
                <div className="glass-panel p-6">
                    <h2 className="text-xl font-bold mb-4">All Accounts ({users.length})</h2>
                    <div className="space-y-4">
                        {users.map(u => (
                            <div key={u.id} className="p-4 rounded bg-white/5 border border-white/10 flex justify-between items-center">
                                <div>
                                    <h4 className="font-medium">{u.email}</h4>
                                    <span className={`text-xs px-2 py-0.5 rounded-full ${u.role === 'ADMIN' ? 'bg-purple-500/20 text-purple-300' : u.role === 'TEACHER' ? 'bg-blue-500/20 text-blue-300' : 'bg-green-500/20 text-green-300'}`}>
                                        {u.role}
                                    </span>
                                </div>
                                {u.role !== 'ADMIN' && (
                                    <Button variant="ghost" size="sm" className="text-red-400 hover:text-red-300" onClick={() => handleDeleteUser(u.id)}>Delete</Button>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Students List */}
                <div className="glass-panel p-6">
                    <h2 className="text-xl font-bold mb-4">Students ({students.length})</h2>
                    <div className="space-y-4">
                        {students.map(student => (
                            <div key={student.id} className="p-4 rounded bg-white/5 border border-white/10 flex justify-between items-center">
                                <div>
                                    <h4 className="font-medium">{student.fullName}</h4>
                                    <span className="text-xs text-muted">{student.email}</span>
                                </div>
                                <Button variant="ghost" size="sm" className="text-red-400 hover:text-red-300" onClick={() => handleDeleteStudent(student.id)}>Delete</Button>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Teachers List */}
                <div className="glass-panel p-6">
                    <h2 className="text-xl font-bold mb-4">Teachers ({teachers.length})</h2>
                    <div className="space-y-4">
                        {teachers.map(teacher => (
                            <div key={teacher.id} className="p-4 rounded bg-white/5 border border-white/10 flex justify-between items-center">
                                <div>
                                    <h4 className="font-medium">{teacher.fullName}</h4>
                                    <span className="text-xs text-muted">{teacher.email}</span>
                                    <div className="text-xs text-blue-300">{teacher.speciality}</div>
                                </div>
                                <Button variant="ghost" size="sm" className="text-red-400 hover:text-red-300" onClick={() => handleDeleteTeacher(teacher.id)}>Delete</Button>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
