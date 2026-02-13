import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import MainLayout from '../components/layout/MainLayout';
import { Filter, Download, Eye, Search, Calendar, ChevronDown, MoreHorizontal, FileText } from 'lucide-react';
import { reports, projects } from '../data/mockData';
import Badge from '../components/ui/Badge';
import './Repository.css';

const Repository = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [filterProject, setFilterProject] = useState('All');
    const [filterPeriod, setFilterPeriod] = useState('All');
    const [filterStatus, setFilterStatus] = useState('All');

    const periods = ['Daily', 'Weekly', 'Monthly', 'Quarterly', 'Annual'];

    const filteredReports = reports.filter(report => {
        const matchesSearch = report.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            report.project.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesProject = filterProject === 'All' || report.project === filterProject;
        const matchesPeriod = filterPeriod === 'All' || report.period === filterPeriod;
        const matchesStatus = filterStatus === 'All' || report.status === filterStatus;

        return matchesSearch && matchesProject && matchesPeriod && matchesStatus;
    });

    return (
        <MainLayout title="Report Repository">
            <div className="repository-page">
                {/* ADVANCED FILTERING BAR */}
                <div className="repo-toolbar animate-fade-in">
                    <div className="search-box">
                        <Search size={18} className="search-icon" />
                        <input
                            type="text"
                            placeholder="Search by report name or project..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>

                    <div className="filter-actions">
                        <div className="custom-select-wrapper">
                            <select
                                value={filterProject}
                                onChange={(e) => setFilterProject(e.target.value)}
                                className="modern-select"
                            >
                                <option value="All">All Projects</option>
                                {projects.map(p => <option key={p.id} value={p.name}>{p.name}</option>)}
                            </select>
                            <ChevronDown size={14} className="select-arrow" />
                        </div>

                        <div className="custom-select-wrapper">
                            <select
                                value={filterPeriod}
                                onChange={(e) => setFilterPeriod(e.target.value)}
                                className="modern-select"
                            >
                                <option value="All">All Periods</option>
                                {periods.map(p => <option key={p} value={p}>{p}</option>)}
                            </select>
                            <ChevronDown size={14} className="select-arrow" />
                        </div>

                        <div className="status-filter-pills">
                            {['All', 'Approved', 'Submitted', 'Rejected', 'Due'].map(status => (
                                <button
                                    key={status}
                                    onClick={() => setFilterStatus(status)}
                                    className={`status-pill ${filterStatus === status ? 'active' : ''}`}
                                >
                                    {status}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* AUDIT TABLE CONTAINER */}
                <div className="audit-table-wrapper animate-slide-up">
                    <table className="audit-table">
                        <thead>
                            <tr>
                                <th>Report Details</th>
                                <th>Period</th>
                                <th>Next Due date</th>
                                <th>Checker</th>
                                <th>Status</th>
                                <th className="text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredReports.map((report) => (
                                <tr key={report.id} className="audit-row">
                                    <td>
                                        <div className="report-cell">
                                            <div className="report-icon-sm">
                                                <FileText size={16} />
                                            </div>
                                            <div className="report-meta">
                                                <Link to={`/report/${report.id}`} className="report-title-bold hover:text-indigo-600 hover:underline">
                                                    {report.title}
                                                </Link>
                                                <span className="report-project-subtext">{report.project}</span>
                                            </div>
                                        </div>
                                    </td>
                                    <td>
                                        <div className="period-tag">
                                            <Calendar size={12} />
                                            <span>{report.period}</span>
                                        </div>
                                    </td>
                                    <td>
                                        <div className="timestamp-cell">
                                            <span className="date-main">
                                                {report.dueDate ? new Date(report.dueDate).toLocaleDateString() : (report.submittedAt ? new Date(report.submittedAt).toLocaleDateString() : '-')}
                                            </span>
                                            <span className="time-sub">
                                                {report.dueDate ? new Date(report.dueDate).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : (report.submittedAt ? new Date(report.submittedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '')}
                                            </span>
                                        </div>
                                    </td>
                                    <td>
                                        <span className="checker-name-cell">{report.checker || '-'}</span>
                                    </td>
                                    <td>
                                        <Badge status={report.status} />
                                    </td>
                                    <td className="text-right">
                                        <div className="action-button-group">
                                            <Link to={`/report/${report.id}`} className="audit-action-btn" title="View Details">
                                                <Eye size={18} />
                                            </Link>
                                            <button className="audit-action-btn" title="Download Report">
                                                <Download size={18} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    {filteredReports.length === 0 && (
                        <div className="empty-results-state">
                            <div className="empty-search-icon">
                                <Search size={40} />
                            </div>
                            <h3>No reports found</h3>
                            <p>Try adjusting your search query or filters to find what you're looking for.</p>
                            <button
                                onClick={() => { setSearchQuery(''); setFilterProject('All'); setFilterPeriod('All'); setFilterStatus('All'); }}
                                className="reset-search-btn"
                            >
                                Clear all filters
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </MainLayout>
    );
};

export default Repository;
