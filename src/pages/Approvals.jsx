import React, { useState } from 'react';
import MainLayout from '../components/layout/MainLayout';
import { reports } from '../data/mockData';
import Badge from '../components/ui/Badge';
import { CheckCircle, User, Clock, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Approvals.css';

const Approvals = () => {
    // Mock 'Submitted' reports for the checker
    const [pendingReports] = useState(
        reports.filter(r => r.status === 'Submitted' || r.status === 'Pending')
    );

    return (
        <MainLayout title="Approvals Queue">
            <div className="approvals-container">

                <div className="glass-panel p-6 mb-6">
                    <h2 className="text-xl font-semibold mb-2">Pending Reviews</h2>
                    <p className="text-slate-400">You have {pendingReports.length} reports waiting for your approval.</p>
                </div>

                <div className="approval-list">
                    {pendingReports.map(report => (
                        <Link to={`/report/${report.id}`} key={report.id} className="approval-card glass-panel-hover">
                            <div className="card-header">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h3 className="font-semibold text-lg">{report.title}</h3>
                                        <p className="text-sm text-slate-400">{report.project} • {report.period}</p>
                                    </div>
                                    <Badge status={report.status} />
                                </div>
                            </div>

                            <div className="card-body my-4 space-y-2">
                                <div className="flex items-center gap-2 text-sm text-slate-300">
                                    <User size={16} className="text-indigo-400" />
                                    <span>Submitted by {report.submittedBy || 'John Doe'}</span>
                                </div>
                                <div className="flex items-center gap-2 text-sm text-slate-300">
                                    <Clock size={16} className="text-amber-400" />
                                    <span>Submitted on {report.submittedAt ? new Date(report.submittedAt).toLocaleDateString() : 'Today'}</span>
                                </div>
                            </div>

                            <div className="card-footer border-t border-white/10 pt-4 flex justify-between items-center">
                                <span className="text-xs text-slate-500 font-medium uppercase tracking-wider">
                                    Due: {report.dueDate ? new Date(report.dueDate).toLocaleDateString() : 'Tomorrow'}
                                </span>

                                <div className="flex gap-3 items-center">
                                    <span className="flex items-center text-sm text-indigo-400 font-medium">
                                        Review <ArrowRight size={16} className="ml-1" />
                                    </span>
                                </div>
                            </div>
                        </Link>
                    ))}

                    {pendingReports.length === 0 && (
                        <div className="text-center py-12">
                            <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4">
                                <CheckCircle size={32} className="text-slate-500" />
                            </div>
                            <h3 className="text-lg font-medium">All caught up!</h3>
                            <p className="text-slate-500">No pending reports to review.</p>
                        </div>
                    )}
                </div>
            </div>
        </MainLayout>
    );
};

export default Approvals;
