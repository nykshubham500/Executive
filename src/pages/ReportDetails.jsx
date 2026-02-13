import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import MainLayout from '../components/layout/MainLayout';
import { reports } from '../data/mockData';
import Badge from '../components/ui/Badge';
import ReviewModal from '../components/ui/ReviewModal';
import { ArrowLeft, Calendar, User, FileText, CheckCircle, Clock, Download, XCircle } from 'lucide-react';
import './ReportDetails.css';

const ReportDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const report = reports.find(r => r.id === parseInt(id));
    const [activeTab, setActiveTab] = useState('overview');
    const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);

    const handleReviewSubmit = (action, comment) => {
        // Simulate API call
        alert(`Report ${action === 'approve' ? 'Approved' : 'Rejected'}!\nComment: ${comment}`);
        setIsReviewModalOpen(false);
        navigate('/approvals');
    };

    if (!report) {
        return (
            <MainLayout title="Report Not Found">
                <div className="p-8 text-center">Report with ID {id} not found.</div>
            </MainLayout>
        );
    }

    return (
        <MainLayout title="Report Details">
            <div className="details-container">
                <button onClick={() => navigate(-1)} className="back-btn">
                    <ArrowLeft size={16} /> Back
                </button>

                <div className="glass-panel p-6 header-panel">
                    <div className="flex justify-between items-start">
                        <div>
                            <h1 className="text-2xl font-bold mb-2">{report.title}</h1>
                            <div className="flex items-center gap-4 text-sm text-slate-400">
                                <span className="flex items-center gap-1"><FileText size={14} /> {report.project}</span>
                                <span className="flex items-center gap-1"><Calendar size={14} /> {report.period}</span>
                            </div>
                        </div>
                        <div className="flex flex-col items-end gap-2">
                            <Badge status={report.status} />
                            <span className="text-xs text-slate-500">ID: #{report.id}</span>
                        </div>
                    </div>
                </div>

                <div className="tabs">
                    <button
                        className={`tab-btn ${activeTab === 'overview' ? 'active' : ''}`}
                        onClick={() => setActiveTab('overview')}
                    >
                        Overview
                    </button>
                    <button
                        className={`tab-btn ${activeTab === 'history' ? 'active' : ''}`}
                        onClick={() => setActiveTab('history')}
                    >
                        Version History
                    </button>
                </div>

                <div className="tab-content">
                    {activeTab === 'overview' && (
                        <div className="glass-panel p-6 animate-fade-in">
                            <h3 className="section-title">Current Submission</h3>

                            <div className="details-grid">
                                <div className="detail-item">
                                    <label>Submitted By</label>
                                    <div className="flex items-center gap-2">
                                        <div className="avatar-small">JD</div>
                                        <span>{report.submittedBy || 'N/A'}</span>
                                    </div>
                                </div>
                                <div className="detail-item">
                                    <label>Submission Date</label>
                                    <span>{report.submittedAt ? new Date(report.submittedAt).toLocaleString() : 'Not submitted'}</span>
                                </div>
                                <div className="detail-item">
                                    <label>Current Checker</label>
                                    <div className="flex items-center gap-2">
                                        <div className="avatar-small">JS</div>
                                        <span>{report.checker || 'Unassigned'}</span>
                                    </div>
                                </div>
                                <div className="detail-item">
                                    <label>Planned Due Date</label>
                                    <span>{report.dueDate ? new Date(report.dueDate).toLocaleDateString() : '2023-11-01'}</span>
                                </div>
                            </div>

                            {/* Conditional Actions */}
                            <div className="mt-8 pt-6 border-t border-white/10 flex gap-4">
                                <button className="btn btn-primary">Download Report</button>
                                {report.status === 'Pending' && (
                                    <button
                                        className="btn btn-secondary"
                                        onClick={() => setIsReviewModalOpen(true)}
                                    >
                                        Review
                                    </button>
                                )}
                            </div>
                        </div>
                    )}

                    {activeTab === 'history' && (
                        <div className="audit-table-panel animate-fade-in">
                            <table className="version-audit-table">
                                <thead>
                                    <tr>
                                        <th>Version</th>
                                        <th>Submitted By</th>
                                        <th>Date & Time</th>
                                        <th>Status</th>
                                        <th>Feedback / Comments</th>
                                        <th className="text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {[
                                        { v: 'v2.0', user: report.submittedBy, date: report.submittedAt, status: 'Approved', comment: 'All compliance metrics met.' },
                                        { v: 'v1.0', user: report.submittedBy, date: '2023-10-24T09:00:00', status: 'Rejected', comment: 'Missing Appendix B attachment.' }
                                    ].map((item, index) => (
                                        <tr key={index} className="audit-row">
                                            <td>
                                                <span className="version-chip">{item.v}</span>
                                            </td>
                                            <td>
                                                <div className="flex items-center gap-2">
                                                    <div className="avatar-xs">
                                                        {item.user?.split(' ').map(n => n[0]).join('')}
                                                    </div>
                                                    <span className="text-sm font-medium">{item.user}</span>
                                                </div>
                                            </td>
                                            <td>
                                                <div className="timestamp-cell">
                                                    <span className="date-main">{new Date(item.date).toLocaleDateString()}</span>
                                                    <span className="time-sub">{new Date(item.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                                </div>
                                            </td>
                                            <td>
                                                <Badge status={item.status} />
                                            </td>
                                            <td>
                                                <p className="comment-text">{item.comment}</p>
                                            </td>
                                            <td className="text-right">
                                                <button className="audit-action-btn" title="Download Version">
                                                    <Download size={16} />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>

            {/* Review Modal */}
            <ReviewModal
                isOpen={isReviewModalOpen}
                onClose={() => setIsReviewModalOpen(false)}
                reportTitle={report.title}
                onSubmit={handleReviewSubmit}
            />
        </MainLayout>
    );
};

export default ReportDetails;
