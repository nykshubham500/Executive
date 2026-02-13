import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import MainLayout from '../components/layout/MainLayout';
import {
    Save, X, Info, Clock
} from 'lucide-react';
import './NewProject.css';

const NewProject = () => {
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(false);

    const [formData, setFormData] = useState({
        name: '',
        projectId: 'PRJ-' + Math.floor(1000 + Math.random() * 9000),
        clientName: '',
        description: ''
    });

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleCreateProject = (e) => {
        e.preventDefault();

        // Basic Validation
        if (!formData.name || !formData.clientName) {
            alert('Please fill in required fields');
            return;
        }

        setIsLoading(true);

        // Simulate API call
        setTimeout(() => {
            // Persist for mock session
            const existingProjects = JSON.parse(localStorage.getItem('truboard_projects') || '[]');
            const newProject = {
                id: formData.projectId || (Math.floor(Math.random() * 10000)),
                name: formData.name,
                client: formData.clientName,
                status: 'Active',
                summary: formData.description || 'New project created via workspace.',
                complianceRate: 0,
                reportsConfigured: 0,
                nextDue: null
            };
            localStorage.setItem('truboard_projects', JSON.stringify([newProject, ...existingProjects]));

            setIsLoading(false);
            navigate('/projects');
        }, 1500);
    };

    return (
        <MainLayout title="Create New Project">
            <div className="new-project-container animate-fade-in">
                <div className="creation-header-actions">
                    <div className="header-text">
                        <h2>Create New Project</h2>
                        <p>Set up a project to manage reports, schedules, and team responsibilities.</p>
                    </div>
                    <div className="header-buttons">
                        <button
                            className="btn btn-ghost"
                            onClick={() => navigate('/projects')}
                            disabled={isLoading}
                        >
                            <X size={18} /> Cancel
                        </button>
                        <button
                            className="btn btn-primary"
                            onClick={handleCreateProject}
                            disabled={isLoading}
                        >
                            {isLoading ? (
                                <>
                                    <Clock size={18} className="animate-spin" /> Saving...
                                </>
                            ) : (
                                <>
                                    <Save size={18} /> Create Project
                                </>
                            )}
                        </button>
                    </div>
                </div>

                <div className="creation-form-wrapper">
                    <form className="creation-card" onSubmit={handleCreateProject}>

                        {/* SECTION 1: PROJECT INFORMATION */}
                        <div className="form-section">
                            <div className="section-header">
                                <div className="section-icon">
                                    <Info size={20} />
                                </div>
                                <div>
                                    <h3>Project Information</h3>
                                    <p>Core identity and descriptive details of the project.</p>
                                </div>
                            </div>

                            <div className="form-grid">
                                <div className="form-group full-width">
                                    <label>Project Name <span className="required">*</span></label>
                                    <input
                                        type="text"
                                        name="name"
                                        placeholder="e.g. Infrastructure Compliance"
                                        value={formData.name}
                                        onChange={handleInputChange}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Project ID</label>
                                    <input
                                        type="text"
                                        name="projectId"
                                        value={formData.projectId}
                                        onChange={handleInputChange}
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Client Name <span className="required">*</span></label>
                                    <input
                                        type="text"
                                        name="clientName"
                                        placeholder="e.g. Truboard Partners"
                                        value={formData.clientName}
                                        onChange={handleInputChange}
                                        required
                                    />
                                </div>
                                <div className="form-group full-width">
                                    <label>Project Description</label>
                                    <textarea
                                        name="description"
                                        rows="6"
                                        placeholder="Describe the scope and purpose of this project..."
                                        value={formData.description}
                                        onChange={handleInputChange}
                                    ></textarea>
                                </div>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </MainLayout>
    );
};

export default NewProject;
