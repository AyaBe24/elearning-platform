import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { courseService } from '../services/courseService';
import { videoService } from '../services/videoService';
import Button from '../components/Button';
import Input from '../components/Input';
import { Video, Plus, ExternalLink, Clock, PlayCircle } from 'lucide-react';
import './TeacherCoursePage.css';

const TeacherCoursePage = () => {
    const { courseId } = useParams();
    const [course, setCourse] = useState(null);
    const [videos, setVideos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [newVideo, setNewVideo] = useState({ title: '', url: '', duration: 0 });
    const navigate = useNavigate();

    useEffect(() => {
        loadCourseData();
    }, [courseId]);

    const loadCourseData = async () => {
        try {
            const courseData = await courseService.getCourseById(courseId);
            setCourse(courseData);
            const videosData = await videoService.getVideosByCourse(courseId);
            setVideos(videosData);
        } catch (error) {
            console.error("Failed to load course data", error);
        } finally {
            setLoading(false);
        }
    };

    const handleAddVideo = async (e) => {
        e.preventDefault();
        try {
            await videoService.addVideo(courseId, newVideo);
            setNewVideo({ title: '', url: '', duration: 0 });
            loadCourseData(); // Reload
        } catch (error) {
            console.error("Failed to add video", error);
            alert("Failed to add video");
        }
    };

    if (loading) return <div className="text-center mt-20">Loading...</div>;
    if (!course) return <div className="text-center mt-20">Course not found</div>;

    return (
        <div className="teacher-course-page container">
            <Button variant="ghost" onClick={() => navigate('/teacher-dashboard')} className="back-button">
                ← Back to Dashboard
            </Button>

            <div className="course-header glass-panel">
                <div className="course-header-content">
                    <div className="course-header-icon">
                        <Video size={32} />
                    </div>
                    <div>
                        <h1>{course.title}</h1>
                        <p>{course.description}</p>
                        <div className="course-header-meta">
                            <span className="course-meta-item">
                                <Video size={16} />
                                {videos.length} {videos.length === 1 ? 'Video' : 'Videos'}
                            </span>
                            <span className="course-meta-item">
                                <Clock size={16} />
                                {videos.reduce((total, v) => total + (v.duration || 0), 0)} min total
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid">
                {/* Add Video Form */}
                <div className="form-section glass-panel">
                    <div className="section-header">
                        <div className="section-icon">
                            <Plus size={20} />
                        </div>
                        <div>
                            <h2>Add New Video</h2>
                            <p className="section-subtitle">Add a new video to your course</p>
                        </div>
                    </div>
                    <form onSubmit={handleAddVideo}>
                        <Input
                            label="Video Title"
                            type="text"
                            value={newVideo.title}
                            onChange={e => setNewVideo({ ...newVideo, title: e.target.value })}
                            placeholder="Enter video title"
                            required
                        />
                        <Input
                            label="YouTube URL"
                            type="url"
                            value={newVideo.url}
                            onChange={e => setNewVideo({ ...newVideo, url: e.target.value })}
                            placeholder="https://youtube.com/watch?v=..."
                            required
                        />
                        <Input
                            label="Duration (minutes)"
                            type="number"
                            value={newVideo.duration}
                            onChange={e => setNewVideo({ ...newVideo, duration: parseInt(e.target.value) })}
                            placeholder="0"
                            required
                        />
                        <Button variant="primary" type="submit" className="w-full mt-4">
                            <Plus size={18} style={{ marginRight: '0.5rem' }} />
                            Add Video
                        </Button>
                    </form>
                </div>

                {/* Video List */}
                <div className="videos-section glass-panel">
                    <div className="section-header">
                        <div className="section-icon">
                            <PlayCircle size={20} />
                        </div>
                        <div>
                            <h2>Course Videos</h2>
                            <p className="section-subtitle">{videos.length} {videos.length === 1 ? 'video' : 'videos'} in this course</p>
                        </div>
                    </div>
                    {videos.length === 0 ? (
                        <div className="empty-state">
                            <Video size={48} style={{ color: 'var(--color-text-muted)', marginBottom: '1rem', opacity: 0.5 }} />
                            <p>No videos added yet.</p>
                            <p className="empty-state-hint">Add your first video using the form on the left</p>
                        </div>
                    ) : (
                        <div className="video-list">
                            {videos.map((video, index) => (
                                <div key={video.id} className="video-item-list">
                                    <div className="video-item-number">
                                        {index + 1}
                                    </div>
                                    <div className="video-item-content">
                                        <h4>{video.title}</h4>
                                        <div className="video-item-meta">
                                            <span>
                                                <Clock size={14} />
                                                {video.duration} mins
                                            </span>
                                        </div>
                                    </div>
                                    <a href={video.url} target="_blank" rel="noopener noreferrer" className="video-link">
                                        <ExternalLink size={16} style={{ marginRight: '0.5rem' }} />
                                        Watch
                                    </a>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default TeacherCoursePage;
