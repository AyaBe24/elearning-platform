import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { courseService } from '../services/courseService';
import { videoService } from '../services/videoService';
import Button from '../components/Button';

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
        <div className="container" style={{ paddingTop: '100px' }}>
            <Button variant="ghost" onClick={() => navigate('/teacher-dashboard')} className="mb-4">
                ← Back to Dashboard
            </Button>

            <div className="glass-panel p-8 mb-8">
                <h1 className="text-2xl font-bold mb-2">{course.title}</h1>
                <p className="text-muted">{course.description}</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Add Video Form */}
                <div className="glass-panel p-6">
                    <h2 className="text-xl mb-4">Add New Video</h2>
                    <form onSubmit={handleAddVideo} className="space-y-4">
                        <div>
                            <label className="block mb-2">Video Title</label>
                            <input
                                type="text"
                                className="w-full p-2 rounded bg-white/10 border border-white/20 text-white"
                                value={newVideo.title}
                                onChange={e => setNewVideo({ ...newVideo, title: e.target.value })}
                                required
                            />
                        </div>
                        <div>
                            <label className="block mb-2">YouTube URL</label>
                            <input
                                type="url"
                                className="w-full p-2 rounded bg-white/10 border border-white/20 text-white"
                                value={newVideo.url}
                                onChange={e => setNewVideo({ ...newVideo, url: e.target.value })}
                                placeholder="https://youtube.com/watch?v=..."
                                required
                            />
                        </div>
                        <div>
                            <label className="block mb-2">Duration (minutes)</label>
                            <input
                                type="number"
                                className="w-full p-2 rounded bg-white/10 border border-white/20 text-white"
                                value={newVideo.duration}
                                onChange={e => setNewVideo({ ...newVideo, duration: parseInt(e.target.value) })}
                                required
                            />
                        </div>
                        <Button variant="primary" type="submit">Add Video</Button>
                    </form>
                </div>

                {/* Video List */}
                <div className="glass-panel p-6">
                    <h2 className="text-xl mb-4">Course Videos</h2>
                    {videos.length === 0 ? (
                        <p className="text-muted">No videos added yet.</p>
                    ) : (
                        <div className="space-y-4">
                            {videos.map(video => (
                                <div key={video.id} className="p-4 rounded bg-white/5 border border-white/10 flex justify-between items-center">
                                    <div>
                                        <h4 className="font-medium">{video.title}</h4>
                                        <span className="text-xs text-muted">{video.duration} mins</span>
                                    </div>
                                    <a href={video.url} target="_blank" rel="noopener noreferrer" className="text-blue-400 text-sm hover:underline">
                                        Watch on YouTube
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
