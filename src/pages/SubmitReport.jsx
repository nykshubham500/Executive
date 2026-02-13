import React, { useState } from 'react';
import MainLayout from '../components/layout/MainLayout';
import { reports } from '../data/mockData';
import Badge from '../components/ui/Badge';
import { UploadCloud, Link as LinkIcon, FileText, Check, AlertCircle, XCircle } from 'lucide-react';
import './SubmitReport.css';

const SubmitReport = () => {
    const [selectedReport, setSelectedReport] = useState(null);
    const [submissionType, setSubmissionType] = useState('file'); // 'file' or 'link'
    const [file, setFile] = useState(null);
    const [link, setLink] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [successId, setSuccessId] = useState(null);

    // Filter for reports that serve as "tasks" (Due, Pending, Rejected)
    const myTasks = reports.filter(r => ['Due', 'Pending', 'Rejected'].includes(r.status));

    const handleFileChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate API call
        setTimeout(() => {
            setIsSubmitting(false);
            setSuccessId(selectedReport.id);
            setFile(null);
            setLink('');
        }, 1500);
    };

    const resetForm = () => {
        setSuccessId(null);
        setSelectedReport(null);
    };

    return (
        <MainLayout title="Submit Report">
            <div className="submit-page-wrapper">
                {/* LEFT PANEL - Task Queue */}
                <aside className="task-sidebar">
                    <div className="sidebar-header">
                        <h2 className="sidebar-title">My Pending Reports</h2>
                        <span className="task-count">{myTasks.length} reports</span>
                    </div>

                    <div className="task-queue">
                        {myTasks.map(report => (
                            <div
                                key={report.id}
                                className={`report-card ${selectedReport?.id === report.id ? 'active' : ''}`}
                                onClick={() => { setSelectedReport(report); setSuccessId(null); }}
                            >
                                <div className="card-top">
                                    <div className="report-info">
                                        <h4 className="report-name">{report.title}</h4>
                                        <p className="project-name">{report.project}</p>
                                    </div>
                                    <Badge status={report.status} />
                                </div>
                                <div className="card-bottom">
                                    <span className="due-date">Due: {report.dueDate ? new Date(report.dueDate).toLocaleDateString() : 'Today'}</span>
                                </div>
                            </div>
                        ))}
                        {myTasks.length === 0 && (
                            <div className="empty-tasks">
                                <Check size={24} className="text-emerald-500 mb-2" />
                                <p>All caught up!</p>
                            </div>
                        )}
                    </div>
                </aside>

                {/* RIGHT PANEL - Workspace */}
                <main className="submission-workspace">
                    {!selectedReport ? (
                        /* Empty State */
                        <div className="workspace-empty-state">
                            <div className="empty-icon-wrapper">
                                <FileText size={48} strokeWidth={1.5} />
                            </div>
                            <h3 className="empty-title">Select a report to begin submission</h3>
                            <p className="empty-subtitle">Choose a report from the left panel to upload and submit.</p>
                        </div>
                    ) : successId === selectedReport.id ? (
                        /* Success State */
                        <div className="workspace-success-state animate-fade-in">
                            <div className="success-icon-wrapper">
                                <Check size={40} />
                            </div>
                            <h2 className="success-title">Submission Successful</h2>
                            <p className="success-subtitle">
                                Your report for <strong>{selectedReport.title}</strong> has been submitted for review.
                            </p>
                            <button onClick={resetForm} className="btn-modern-primary">Submit Another</button>
                        </div>
                    ) : (
                        /* Active Workspace */
                        <div className="active-workspace animate-fade-in">
                            <header className="workspace-header">
                                <div className="header-text">
                                    <h1 className="workspace-title">Submit {selectedReport.title}</h1>
                                    <p className="workspace-subtitle">Submit your report for <strong>{selectedReport.project}</strong> • {selectedReport.period}</p>
                                </div>
                                <button onClick={() => setSelectedReport(null)} className="btn-icon">
                                    <XCircle size={24} />
                                </button>
                            </header>

                            <form onSubmit={handleSubmit} className="submission-form">
                                <div className="form-section">
                                    <label className="input-label">Submission Method</label>
                                    <div className="type-selector">
                                        <button
                                            type="button"
                                            className={`type-btn ${submissionType === 'file' ? 'active' : ''}`}
                                            onClick={() => setSubmissionType('file')}
                                        >
                                            <UploadCloud size={18} /> <span>Upload File</span>
                                        </button>
                                        <button
                                            type="button"
                                            className={`type-btn ${submissionType === 'link' ? 'active' : ''}`}
                                            onClick={() => setSubmissionType('link')}
                                        >
                                            <LinkIcon size={18} /> <span>External Link</span>
                                        </button>
                                    </div>
                                </div>

                                {submissionType === 'file' ? (
                                    <div className="form-section">
                                        <label className="input-label">Report File</label>
                                        <div className="modern-dropzone">
                                            <input
                                                type="file"
                                                id="file-upload"
                                                className="hidden-input"
                                                onChange={handleFileChange}
                                            />
                                            <label htmlFor="file-upload" className="dropzone-inner">
                                                <UploadCloud size={32} className="dropzone-icon" />
                                                <span className="dropzone-text">
                                                    {file ? file.name : "Click to select or drag and drop"}
                                                </span>
                                                <span className="dropzone-hint">Support: PDF, Excel, Word</span>
                                            </label>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="form-section">
                                        <label className="input-label">Report URL</label>
                                        <input
                                            type="url"
                                            required
                                            placeholder="https://sharepoint.com/reports/..."
                                            className="modern-input"
                                            value={link}
                                            onChange={(e) => setLink(e.target.value)}
                                        />
                                    </div>
                                )}


                                <div className="form-actions">
                                    <button
                                        type="submit"
                                        className="btn-modern-primary full-width"
                                        disabled={isSubmitting || (submissionType === 'file' && !file) || (submissionType === 'link' && !link)}
                                    >
                                        {isSubmitting ? 'Processing...' : 'Submit Report'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    )}
                </main>
            </div>
        </MainLayout>
    );
};

export default SubmitReport;
