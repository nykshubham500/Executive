import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import MainLayout from '../components/layout/MainLayout';
import { projects, reports, escalationMatrix, projectMembers } from '../data/mockData';
import {
    Search, Plus, Folder, FileText, ChevronRight, Edit2,
    LayoutGrid, List, Calendar, Users, ShieldAlert, BarChart3,
    ArrowUpRight, Clock, CheckCircle2, MoreVertical, PauseCircle, Pause, Save, X
} from 'lucide-react';
import Badge from '../components/ui/Badge';
import './Projects.css';
import './ReportConfig.css';

// Standalone component so it doesn't remount on every Projects re-render,
// which was causing the "refresh" effect while typing/interacting.
const ReportConfigView = ({
    project,
    onBack,
    configReports,
    setConfigReports,
    localReports,
    setLocalReports,
    localMembers,
    setLocalMembers,
    scheduleModalOpen,
    setScheduleModalOpen,
    editingScheduleId,
    setEditingScheduleId,
}) => {
    const addRow = React.useCallback(() => {
        setConfigReports(prev => [...prev, {
            id: Date.now(),
            title: '',
            reportType: '',
            maker: '',
            checker: '',
            scheduleConfig: {
                configured: false,
                type: 'Monthly',
                repeatOn: '1',
                time: '11:00'
            }
        }]);
    }, [setConfigReports]);

    const deleteRow = React.useCallback((id) => {
        setConfigReports(prev => {
            if (prev.length > 1) {
                return prev.filter(r => r.id !== id);
            }
            return prev;
        });
    }, [setConfigReports]);

    const openScheduleModal = React.useCallback((reportId) => {
        setEditingScheduleId(reportId);
        setScheduleModalOpen(true);
    }, [setEditingScheduleId, setScheduleModalOpen]);

    const updateReport = React.useCallback((id, field, value) => {
        setConfigReports(prev => prev.map(r => r.id === id ? { ...r, [field]: value } : r));
    }, [setConfigReports]);

    const handleSave = () => {
        // Validate required fields
        const hasEmptyTitle = configReports.some(r => !r.title.trim());
        const hasEmptyType = configReports.some(r => !r.reportType || !r.reportType.trim());
        if (hasEmptyTitle) {
            alert('Please fill in all report names');
            return;
        }
        if (hasEmptyType) {
            alert('Please select a report type for all reports');
            return;
        }

        const newReports = configReports.map(r => ({
            id: r.id,
            title: r.title,
            reportType: r.reportType,
            project: project.name,
            period: r.scheduleConfig.type,
            maker: r.maker,
            checker: r.checker,
            status: 'Upcoming',
            dueDate: new Date(Date.now() + 86400000).toISOString()
        }));

        setLocalReports([...newReports, ...localReports]);

        // Auto-add members logic
        const updatedMembers = [...localMembers];
        configReports.forEach(r => {
            [r.maker, r.checker].forEach(name => {
                if (name && !updatedMembers.find(m => m.name === name)) {
                    updatedMembers.push({
                        id: Date.now() + Math.random(),
                        name: name,
                        role: name === r.maker ? 'Maker' : 'Checker',
                        access: name === r.maker ? 'Write Access' : 'Review Access'
                    });
                }
            });
        });
        setLocalMembers(updatedMembers);
        onBack();
    };

    const currentEditingReport = configReports.find(r => r.id === editingScheduleId);

    const updateScheduleConfig = React.useCallback((field, value) => {
        setConfigReports(prev => prev.map(r =>
            r.id === editingScheduleId
                ? { ...r, scheduleConfig: { ...r.scheduleConfig, [field]: value } }
                : r
        ));
    }, [editingScheduleId, setConfigReports]);

    const confirmSchedule = React.useCallback(() => {
        setConfigReports(prev => prev.map(r =>
            r.id === editingScheduleId
                ? { ...r, scheduleConfig: { ...r.scheduleConfig, configured: true } }
                : r
        ));
        setScheduleModalOpen(false);
        setEditingScheduleId(null);
    }, [editingScheduleId, setConfigReports, setScheduleModalOpen, setEditingScheduleId]);

    return (
        <div className="report-config-container animate-fade-in">
            {/* CONFIG HEADER */}
            <div className="workspace-header-details mb-8">
                <div className="flex items-center gap-4">
                    <button className="back-btn-ghost" onClick={onBack}>
                        <Folder size={20} />
                    </button>
                    <div>
                        <div className="flex items-center gap-3">
                            <h2>Configure Reports</h2>
                            <div className="status-dot-badge static">
                                <div className="pulse-dot"></div>
                                Active
                            </div>
                        </div>
                        <p className="text-slate-500 text-sm mt-1">Project ID: #{project.id}</p>
                    </div>
                </div>
                <div className="header-actions flex gap-3">
                    <button type="button" className="btn btn-ghost" onClick={onBack}>Cancel</button>
                    <button type="button" className="btn btn-primary" onClick={handleSave}>
                        <Save size={16} /> Save Reports
                    </button>
                </div>
            </div>

            {/* MAIN CONFIGURATION TABLE */}
            <div className="config-main-card">
                <div className="config-card-header">
                    <div>
                        <h3>Report Configuration</h3>
                        <p>Configure multiple reports with individual schedules and assignments.</p>
                    </div>
                    <button type="button" className="btn btn-primary btn-sm" onClick={addRow}>
                        <Plus size={16} /> Add Report
                    </button>
                </div>

                <div className="config-table-container">
                    <table className="config-table-large">
                        <thead>
                            <tr>
                                <th>Report Name *</th>
                                <th>Report Type *</th>
                                <th>Maker</th>
                                <th>Checker</th>
                                <th>Schedule</th>
                                <th className="actions-col"></th>
                            </tr>
                        </thead>
                        <tbody>
                            {configReports.map(report => (
                                <tr key={report.id}>
                                    <td>
                                        <input
                                            type="text"
                                            placeholder="e.g. Monthly Compliance Report"
                                            value={report.title}
                                            onChange={(e) => updateReport(report.id, 'title', e.target.value)}
                                            className={`table-input ${!report.title.trim() ? 'input-error' : ''}`}
                                            required
                                        />
                                    </td>
                                    <td>
                                        <input
                                            type="text"
                                            list="report-type-options"
                                            placeholder="e.g. Regulatory, MIS, ESG..."
                                            value={report.reportType || ''}
                                            onChange={(e) => updateReport(report.id, 'reportType', e.target.value)}
                                            className={`table-input ${!report.reportType || !report.reportType.trim() ? 'input-error' : ''}`}
                                            required
                                        />
                                    </td>
                                    <td>
                                        <select
                                            value={report.maker}
                                            onChange={(e) => updateReport(report.id, 'maker', e.target.value)}
                                            className="table-select"
                                        >
                                            <option value="">Select Maker</option>
                                            <option>John Doe</option>
                                            <option>Alice Cooper</option>
                                            <option>Sam Altman</option>
                                        </select>
                                    </td>
                                    <td>
                                        <select
                                            value={report.checker}
                                            onChange={(e) => updateReport(report.id, 'checker', e.target.value)}
                                            className="table-select"
                                        >
                                            <option value="">Select Checker</option>
                                            <option>Jane Smith</option>
                                            <option>Bob Marley</option>
                                            <option>Sundar Pichai</option>
                                        </select>
                                    </td>
                                    <td>
                                        <button
                                            type="button"
                                            className={`schedule-btn ${report.scheduleConfig.configured ? 'configured' : ''}`}
                                            onClick={() => openScheduleModal(report.id)}
                                        >
                                            <Clock size={14} />
                                            {report.scheduleConfig.configured ? 'Schedule Configured' : 'Configure Schedule'}
                                        </button>
                                        {report.scheduleConfig.configured && (
                                            <div className="schedule-summary">
                                                {report.scheduleConfig.type} at {report.scheduleConfig.time}
                                            </div>
                                        )}
                                    </td>
                                    <td className="actions-col">
                                        {configReports.length > 1 && (
                                            <button
                                                type="button"
                                                className="delete-row-btn"
                                                onClick={() => deleteRow(report.id)}
                                                title="Delete Report"
                                            >
                                                <X size={16} />
                                            </button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                        </table>
                        <datalist id="report-type-options">
                            <option value="Regulatory" />
                            <option value="MIS" />
                            <option value="Operational" />
                            <option value="ESG" />
                            <option value="Audit" />
                        </datalist>
                </div>
            </div>

            {/* SCHEDULE CONFIGURATION MODAL */}
            {scheduleModalOpen && currentEditingReport && (
                <div className="schedule-modal-overlay" onClick={() => setScheduleModalOpen(false)}>
                    <div className="schedule-modal-container" onClick={(e) => e.stopPropagation()}>
                        <div className="schedule-modal-header">
                            <div>
                                <h3>Configure Schedule</h3>
                                <p className="text-sm text-slate-500 mt-1">
                                    {currentEditingReport.title || 'Untitled Report'}
                                </p>
                            </div>
                            <button
                                type="button"
                                className="modal-close-btn"
                                onClick={() => setScheduleModalOpen(false)}
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <div className="schedule-modal-body">
                            <div className="schedule-form-grid">
                                <div className="form-group-modal">
                                    <label>Repeat Type</label>
                                    <select
                                        value={currentEditingReport.scheduleConfig.type}
                                        onChange={(e) => updateScheduleConfig('type', e.target.value)}
                                    >
                                        <option>Daily</option>
                                        <option>Weekly</option>
                                        <option>Monthly</option>
                                        <option>Quarterly</option>
                                    </select>
                                </div>

                                {currentEditingReport.scheduleConfig.type === 'Weekly' && (
                                    <div className="form-group-modal">
                                        <label>Repeat On (Day)</label>
                                        <select
                                            value={currentEditingReport.scheduleConfig.repeatOn}
                                            onChange={(e) => updateScheduleConfig('repeatOn', e.target.value)}
                                        >
                                            <option value="Monday">Monday</option>
                                            <option value="Tuesday">Tuesday</option>
                                            <option value="Wednesday">Wednesday</option>
                                            <option value="Thursday">Thursday</option>
                                            <option value="Friday">Friday</option>
                                            <option value="Saturday">Saturday</option>
                                            <option value="Sunday">Sunday</option>
                                        </select>
                                    </div>
                                )}

                                {currentEditingReport.scheduleConfig.type === 'Monthly' && (
                                    <div className="form-group-modal">
                                        <label>Repeat On (Day of Month)</label>
                                        <input
                                            type="number"
                                            min="1"
                                            max="31"
                                            value={currentEditingReport.scheduleConfig.repeatOn}
                                            onChange={(e) => updateScheduleConfig('repeatOn', e.target.value)}
                                        />
                                    </div>
                                )}

                                {currentEditingReport.scheduleConfig.type === 'Quarterly' && (
                                    <div className="form-group-modal">
                                        <label>Repeat On (Date)</label>
                                        <input
                                            type="date"
                                            value={currentEditingReport.scheduleConfig.repeatOn}
                                            onChange={(e) => updateScheduleConfig('repeatOn', e.target.value)}
                                        />
                                    </div>
                                )}

                                <div className="form-group-modal">
                                    <label>Submission Time</label>
                                    <input
                                        type="time"
                                        value={currentEditingReport.scheduleConfig.time}
                                        onChange={(e) => updateScheduleConfig('time', e.target.value)}
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="schedule-modal-footer">
                            <button
                                type="button"
                                className="btn btn-ghost"
                                onClick={() => setScheduleModalOpen(false)}
                            >
                                Cancel
                            </button>
                            <button
                                type="button"
                                className="btn btn-primary"
                                onClick={confirmSchedule}
                            >
                                <Save size={16} /> Save Schedule
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

const Projects = () => {
    const navigate = useNavigate();
    const [searchQuery, setSearchQuery] = useState('');
    const [viewMode, setViewMode] = useState('grid');
    const [selectedProject, setSelectedProject] = useState(null);
    const [activeTab, setActiveTab] = useState('overview');
    const [isConfiguringReport, setIsConfiguringReport] = useState(false);

    // State with localStorage persistence for mock demo
    const [localProjects, setLocalProjects] = useState(() => {
        const saved = localStorage.getItem('truboard_projects');
        return saved ? JSON.parse(saved) : projects;
    });
    const [localReports, setLocalReports] = useState(() => {
        const saved = localStorage.getItem('truboard_reports');
        return saved ? JSON.parse(saved) : reports;
    });
    const [localMembers, setLocalMembers] = useState(() => {
        const saved = localStorage.getItem('truboard_members');
        return saved ? JSON.parse(saved) : projectMembers;
    });
    const [localEscalationConfig, setLocalEscalationConfig] = useState(() => {
        const saved = localStorage.getItem('truboard_escalation_config');
        return saved ? JSON.parse(saved) : {};
    });

    const [configReports, setConfigReports] = useState([{
        id: Date.now(),
        title: '',
        reportType: '',
        maker: '',
        checker: '',
        scheduleConfig: {
            configured: false,
            type: 'Monthly',
            repeatOn: '1',
            time: '11:00'
        }
    }]);

    const [scheduleModalOpen, setScheduleModalOpen] = useState(false);
    const [editingScheduleId, setEditingScheduleId] = useState(null);

    // Effect to sync reports and members back to storage
    React.useEffect(() => {
        localStorage.setItem('truboard_reports', JSON.stringify(localReports));
    }, [localReports]);

    React.useEffect(() => {
        localStorage.setItem('truboard_members', JSON.stringify(localMembers));
    }, [localMembers]);

    React.useEffect(() => {
        localStorage.setItem('truboard_escalation_config', JSON.stringify(localEscalationConfig));
    }, [localEscalationConfig]);

    const filteredProjects = localProjects.filter(p =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleBackToList = () => {
        setSelectedProject(null);
        setActiveTab('overview');
    };

    // --- SUB-COMPONENTS ---

    const OverviewTab = ({ project }) => (
        <div className="tab-pane animate-fade-in">
            <div className="stats-header-grid">
                <div className="stat-card glass-panel">
                    <div className="stat-card-top">
                        <div className="stat-icon-wrapper text-indigo-600">
                            <BarChart3 size={20} />
                        </div>
                        <span className="stat-label">Compliance Rate</span>
                    </div>
                    <div className="stat-card-body">
                        <div className="stat-value">{project.complianceRate}%</div>
                        <div className="stat-trend positive">
                            <ArrowUpRight size={14} />
                            <span>+2.4% <small>vs last month</small></span>
                        </div>
                    </div>
                </div>
                <div className="stat-card glass-panel">
                    <div className="stat-card-top">
                        <div className="stat-icon-wrapper text-blue-600">
                            <FileText size={20} />
                        </div>
                        <span className="stat-label">Total Reports</span>
                    </div>
                    <div className="stat-card-body">
                        <div className="stat-value">{localReports.filter(r => r.project === project.name).length}</div>
                    </div>
                </div>
                <div className="stat-card glass-panel">
                    <div className="stat-card-top">
                        <div className="stat-icon-wrapper text-amber-600">
                            <Clock size={20} />
                        </div>
                        <span className="stat-label">Upcoming Submission</span>
                    </div>
                    <div className="stat-card-body">
                        <div className="stat-value">{project.nextDue ? '2 Days' : 'N/A'}</div>
                    </div>
                </div>
            </div>

            <div className="overview-content-grid mt-6">
                <div className="content-card glass-panel p-6">
                    <h3>Project Summary</h3>
                    <p className="text-slate-400 leading-relaxed mt-4">
                        {project.summary}
                    </p>
                </div>
                <div className="content-card glass-panel p-6">
                    <h3>Recent Activity</h3>
                    <div className="activity-list mt-4">
                        <div className="activity-item">
                            <div className="activity-marker approved"></div>
                            <div className="activity-info">
                                <span className="activity-title">Monthly MIS Approved</span>
                                <span className="activity-time">2 hours ago • by Jane Smith</span>
                            </div>
                        </div>
                        <div className="activity-item">
                            <div className="activity-marker pending"></div>
                            <div className="activity-info">
                                <span className="activity-title">Daily Generation Report Uploaded</span>
                                <span className="activity-time">5 hours ago • by John Doe</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );

    const ReportsTab = ({ project }) => (
        <div className="tab-pane animate-fade-in">
            <div className="tab-action-bar mb-6">
                <h3>Configured Reports</h3>
                <button className="btn btn-primary btn-sm" onClick={() => setIsConfiguringReport(true)}>
                    <Plus size={16} /> Add Report
                </button>
            </div>
            <div className="audit-table-container glass-panel">
                <table className="audit-table">
                    <thead>
                        <tr>
                            <th>Report Name</th>
                            <th>Frequency</th>
                            <th>Maker</th>
                            <th>Checker</th>
                            <th>Due Date</th>
                            <th>Status</th>
                            <th className="text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {localReports.filter(r => r.project === project.name).map(report => (
                            <tr key={report.id}>
                                <td className="font-semibold">
                                    <Link to={`/report/${report.id}`} className="text-indigo-600 hover:text-indigo-800 hover:underline">
                                        {report.title}
                                    </Link>
                                </td>
                                <td>{report.period}</td>
                                <td>{report.maker || '-'}</td>
                                <td>{report.checker || '-'}</td>
                                <td className="font-medium text-slate-600">
                                    {report.dueDate ? new Date(report.dueDate).toLocaleDateString() : '-'}
                                </td>
                                <td><Badge status={report.status} /></td>
                                <td className="text-right">
                                    <div className="flex justify-end gap-1">
                                        <button className="icon-btn-ghost text-amber-500" title="Pause Report">
                                            <Pause size={14} />
                                        </button>
                                        <button className="icon-btn-ghost"><Edit2 size={14} /></button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );

    const ScheduleTab = () => (
        <div className="tab-pane animate-fade-in">
            <div className="schedule-viz glass-panel p-6">
                <h3>Submission Calendar</h3>
                <div className="calendar-placeholder mt-6">
                    {[
                        { date: 'Oct 25', status: 'Submitted' },
                        { date: 'Oct 26', status: 'Due' },
                        { date: 'Oct 27', status: 'Upcoming' },
                        { date: 'Oct 28', status: 'Rejected' },
                        { date: 'Oct 29', status: 'Approved' }
                    ].map((item, i) => (
                        <div key={i} className="calendar-row">
                            <div className="calendar-date text-slate-500">{item.date}</div>
                            <div className="calendar-event-track">
                                <div className={`calendar-event ${item.status.toLowerCase()}`}>
                                    <div className="event-info">
                                        <span className="event-name">Daily Generation Report</span>
                                        <span className="event-time">Due by 10:00 AM</span>
                                    </div>
                                    <Badge status={item.status} />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );

    const EscalationTab = ({ project }) => {
        const projectId = project.id;

        const rawConfig = localEscalationConfig[projectId] || {};
        const defaultLevels = [
            { id: 'L1', name: '', email: '', delayHours: 24 },
            { id: 'L2', name: '', email: '', delayHours: 48 },
            { id: 'L3', name: '', email: '', delayHours: 72 },
        ];

        const projectConfig = {
            enabled: rawConfig.enabled ?? true,
            complianceThreshold: rawConfig.complianceThreshold ?? 95,
            levels: (rawConfig.levels && rawConfig.levels.length ? rawConfig.levels : defaultLevels),
        };

        const updateConfig = (updater) => {
            setLocalEscalationConfig(prev => {
                const existing = prev[projectId] || projectConfig;
                const next = typeof updater === 'function' ? updater(existing) : updater;
                return {
                    ...prev,
                    [projectId]: next,
                };
            });
        };

        const handleGlobalChange = (field, value) => {
            updateConfig(cfg => ({
                ...cfg,
                [field]: value,
            }));
        };

        const handleLevelChange = (index, field, value) => {
            updateConfig(cfg => {
                const levels = [...(cfg.levels || projectConfig.levels)];
                levels[index] = { ...levels[index], [field]: value };
                return { ...cfg, levels };
            });
        };

        const handleAddLevel = () => {
            updateConfig(cfg => {
                const levels = [...(cfg.levels || projectConfig.levels)];
                const nextIndex = levels.length;
                const id = `L${nextIndex + 1}`;
                levels.push({ id, name: '', email: '', delayHours: 24 });
                return { ...cfg, levels };
            });
        };

        const handleRemoveLevel = (index) => {
            updateConfig(cfg => {
                const levels = [...(cfg.levels || projectConfig.levels)];
                if (levels.length <= 1) return cfg;
                levels.splice(index, 1);
                return { ...cfg, levels };
            });
        };

        const handleSaveEscalation = () => {
            // Config is already persisted via localStorage effect; this is a UX affordance.
            alert('Escalation settings saved for this project.');
        };

        return (
            <div className="tab-pane animate-fade-in">
                <div className="content-card glass-panel p-6">
                    <div className="section-header-lite">
                        <div>
                            <h3>Escalation Setup</h3>
                            <p className="text-slate-500 text-sm mt-2">
                                Configure who gets notified and after how long when project compliance falls below the threshold.
                            </p>
                        </div>
                        <div className="form-grid-config" style={{ maxWidth: 360 }}>
                            <div className="form-group-lite">
                                <label>Compliance Threshold (%)</label>
                                <input
                                    type="number"
                                    min="1"
                                    max="100"
                                    value={projectConfig.complianceThreshold}
                                    onChange={(e) => handleGlobalChange('complianceThreshold', e.target.value)}
                                />
                            </div>
                            <div className="form-group-lite">
                                <label>Escalation Enabled</label>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <input
                                        type="checkbox"
                                        checked={projectConfig.enabled}
                                        onChange={(e) => handleGlobalChange('enabled', e.target.checked)}
                                    />
                                    <span className="text-slate-500 text-sm">
                                        Trigger automatic emails when compliance is breached.
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="audit-table-container glass-panel mt-4">
                        <table className="audit-table">
                            <thead>
                                <tr>
                                    <th>Level</th>
                                    <th>Name</th>
                                    <th>Email Address</th>
                                    <th>Escalation Configuration</th>
                                    <th className="text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {projectConfig.levels.map((level, index) => (
                                    <tr key={level.id}>
                                        <td>
                                            <span className="level-badge">{level.id}</span>
                                        </td>
                                        <td>
                                            <input
                                                type="text"
                                                className="table-input"
                                                placeholder="Escalation contact name"
                                                value={level.name}
                                                onChange={(e) => handleLevelChange(index, 'name', e.target.value)}
                                            />
                                        </td>
                                        <td>
                                            <input
                                                type="email"
                                                className="table-input"
                                                placeholder="name@company.com"
                                                value={level.email}
                                                onChange={(e) => handleLevelChange(index, 'email', e.target.value)}
                                            />
                                        </td>
                                        <td>
                                            <div className="form-group-lite" style={{ marginBottom: 0 }}>
                                                <label>Trigger Delay (hours)</label>
                                                <input
                                                    type="number"
                                                    min="1"
                                                    value={level.delayHours}
                                                    onChange={(e) => handleLevelChange(index, 'delayHours', e.target.value)}
                                                />
                                            </div>
                                        </td>
                                        <td className="text-right">
                                            {projectConfig.levels.length > 1 && (
                                                <button
                                                    type="button"
                                                    className="icon-btn-ghost text-red-500"
                                                    title="Remove level"
                                                    onClick={() => handleRemoveLevel(index)}
                                                >
                                                    <X size={14} />
                                                </button>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <div className="flex justify-between items-center mt-4">
                        <button
                            type="button"
                            className="btn btn-secondary btn-sm"
                            onClick={handleAddLevel}
                        >
                            <Plus size={14} /> Add Level
                        </button>
                        <button
                            type="button"
                            className="btn btn-primary btn-sm"
                            onClick={handleSaveEscalation}
                        >
                            <Save size={14} /> Save Escalation Settings
                        </button>
                    </div>

                    <p className="text-xs text-slate-400 mt-3">
                        Admins can configure any number of escalation levels (L1 … Ln). Settings are stored per project and used by the escalation engine.
                    </p>
                </div>
            </div>
        );
    };

    const MembersTab = () => (
        <div className="tab-pane animate-fade-in">
            <div className="tab-action-bar mb-6">
                <h3>Project Members</h3>
                <button className="btn btn-secondary btn-sm">
                    <Plus size={16} /> Add Member
                </button>
            </div>
            <div className="audit-table-container glass-panel">
                <table className="audit-table">
                    <thead>
                        <tr>
                            <th>User</th>
                            <th>Role</th>
                            <th>Access Level</th>
                            <th className="text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {localMembers.map(member => (
                            <tr key={member.id}>
                                <td>
                                    <div className="flex items-center gap-3">
                                        <div className="avatar-xs text-[10px] bg-slate-100 text-slate-600 border border-slate-200">
                                            {member.name.split(' ').map(n => n[0]).join('')}
                                        </div>
                                        <span className="font-medium">{member.name}</span>
                                    </div>
                                </td>
                                <td>
                                    <span className={`badge-role ${member.role.toLowerCase()}`}>
                                        {member.role}
                                    </span>
                                </td>
                                <td><span className="text-slate-400">{member.access}</span></td>
                                <td className="text-right">
                                    <button className="icon-btn-ghost"><MoreVertical size={14} /></button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );

    return (
        <MainLayout title={selectedProject ? `Project: ${selectedProject.name}` : "Projects"}>
            <div className="projects-container">
                {!selectedProject ? (
                    /* SCREEN 1: PROJECTS LIST */
                    <div className="projects-list-view animate-fade-in">
                        <div className="workspace-header">
                            <div className="search-box">
                                <Search size={18} className="search-icon" />
                                <input
                                    type="text"
                                    placeholder="Search projects..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                            </div>

                            <div className="header-controls">
                                <div className="view-toggle">
                                    <button
                                        className={`toggle-btn ${viewMode === 'grid' ? 'active' : ''}`}
                                        onClick={() => setViewMode('grid')}
                                    >
                                        <LayoutGrid size={18} />
                                    </button>
                                    <button
                                        className={`toggle-btn ${viewMode === 'list' ? 'active' : ''}`}
                                        onClick={() => setViewMode('list')}
                                    >
                                        <List size={18} />
                                    </button>
                                </div>
                                <button
                                    className="btn btn-primary"
                                    onClick={() => navigate('/projects/new')}
                                >
                                    <Plus size={18} /> Create Project
                                </button>
                            </div>
                        </div>

                        <div className={`projects-${viewMode}-layout`}>
                            {filteredProjects.map(project => (
                                <div key={project.id} className="project-card-hifi" onClick={() => setSelectedProject(project)}>
                                    <div className="card-top">
                                        <div className="project-icon-box">
                                            <Folder size={24} />
                                        </div>
                                        <div className="title-section">
                                            <h4>{project.name}</h4>
                                            <span className="id-tag">ID: #{project.id}</span>
                                        </div>
                                        <div className="status-dot-badge">
                                            <div className="pulse-dot"></div>
                                            Active
                                        </div>
                                    </div>

                                    <div className="card-metrics mt-6">
                                        <div className="metric-box">
                                            <span className="val">{localReports.filter(r => r.project === project.name).length}</span>
                                            <span className="lbl">Reports</span>
                                        </div>
                                        <div className="metric-box">
                                            <span className="val">{project.complianceRate}%</span>
                                            <span className="lbl">Compliance</span>
                                        </div>
                                    </div>

                                    <div className="recent-preview mt-6">
                                        <label>Upcoming Reports</label>
                                        <div className="preview-items">
                                            {reports.filter(r => r.project === project.name).slice(0, 2).map((r, i) => (
                                                <Link key={i} to={`/report/${r.id}`} className="preview-row hover:bg-slate-50 transition-colors">
                                                    <FileText size={12} className="text-indigo-400" />
                                                    <span className="preview-title truncate">{r.title}</span>
                                                    <CheckCircle2 size={12} className="text-emerald-400 ml-auto" />
                                                </Link>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="card-footer mt-auto pt-6">
                                        <button className="details-btn">
                                            View Details <ChevronRight size={14} />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ) : (
                    /* SCREEN 2: PROJECT DETAILS WORKSPACE */
                    <div className="project-workspace animate-fade-in">
                        <div className="workspace-header-details">
                            <div className="flex items-center gap-4">
                                <button className="back-btn-ghost" onClick={handleBackToList}>
                                    <Folder size={20} />
                                </button>
                                <div>
                                    <div className="flex items-center gap-3">
                                        <h2>{selectedProject.name}</h2>
                                        <div className="status-dot-badge static">
                                            <div className="pulse-dot"></div>
                                            Active
                                        </div>
                                    </div>
                                    <p className="text-slate-500 text-sm mt-1">Project ID: #{selectedProject.id} • Regulatory Compliance Phase 2</p>
                                </div>
                            </div>
                            <div className="header-actions flex gap-3">
                                <button className="btn btn-ghost text-amber-600 border-amber-200 bg-amber-50">
                                    <PauseCircle size={16} /> Pause Project
                                </button>
                                <button className="btn btn-secondary btn-sm">
                                    <Edit2 size={16} /> Edit Project
                                </button>
                            </div>
                        </div>

                        <div className="workspace-tabs-nav mt-8">
                            {[
                                { id: 'overview', label: 'Overview' },
                                { id: 'reports', label: 'Reports' },
                                { id: 'schedule', label: 'Schedule' },
                                { id: 'escalation', label: 'Escalation' },
                                { id: 'members', label: 'Members & Roles' }
                            ].map(tab => (
                                <button
                                    key={tab.id}
                                    className={`tab-link ${activeTab === tab.id ? 'active' : ''}`}
                                    onClick={() => setActiveTab(tab.id)}
                                >
                                    {tab.id === 'overview' && <LayoutGrid size={16} />}
                                    {tab.id === 'reports' && <FileText size={16} />}
                                    {tab.id === 'schedule' && <Calendar size={16} />}
                                    {tab.id === 'escalation' && <ShieldAlert size={16} />}
                                    {tab.id === 'members' && <Users size={16} />}
                                    <span>{tab.label}</span>
                                </button>
                            ))}
                        </div>

                        <div className="workspace-body mt-8">
                            {isConfiguringReport ? (
                                <ReportConfigView
                                    project={selectedProject}
                                    onBack={() => setIsConfiguringReport(false)}
                                    configReports={configReports}
                                    setConfigReports={setConfigReports}
                                    localReports={localReports}
                                    setLocalReports={setLocalReports}
                                    localMembers={localMembers}
                                    setLocalMembers={setLocalMembers}
                                    scheduleModalOpen={scheduleModalOpen}
                                    setScheduleModalOpen={setScheduleModalOpen}
                                    editingScheduleId={editingScheduleId}
                                    setEditingScheduleId={setEditingScheduleId}
                                />
                            ) : (
                                <>
                                    {activeTab === 'overview' && <OverviewTab project={selectedProject} />}
                                    {activeTab === 'reports' && <ReportsTab project={selectedProject} />}
                                    {activeTab === 'schedule' && <ScheduleTab />}
                                    {activeTab === 'escalation' && <EscalationTab project={selectedProject} />}
                                    {activeTab === 'members' && <MembersTab />}
                                </>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </MainLayout>
    );
};

export default Projects;
