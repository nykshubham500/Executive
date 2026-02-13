import React from 'react';
import { Link } from 'react-router-dom';
import MainLayout from '../components/layout/MainLayout';
import { BarChart3, AlertTriangle, CheckCircle, Clock } from 'lucide-react';
import './Dashboard.css';

const StatCard = ({ title, value, subtext, icon: Icon, colorClass }) => (
    <div className="glass-panel stat-card p-6">
        <div className="stat-content">
            <p className="text-sm text-slate-400 font-medium mb-1">{title}</p>
            <h3>{value}</h3>
            <p className={`stat-subtext ${subtext.includes('+') ? 'positive' : ''}`}>
                {subtext}
            </p>
        </div>
        <div className={`stat-icon ${colorClass}`}>
            <Icon size={24} />
        </div>
    </div>
);

const Dashboard = () => {
    return (
        <MainLayout title="Overview">
            <div className="dashboard-grid">
                <StatCard
                    title="Compliance Rate"
                    value="94%"
                    subtext="+2.5% from last month"
                    icon={CheckCircle}
                    colorClass="bg-emerald"
                />
                <StatCard
                    title="Pending Reports"
                    value="12"
                    subtext="4 due today"
                    icon={Clock}
                    colorClass="bg-amber"
                />
                <StatCard
                    title="Escalations"
                    value="3"
                    subtext="1 requires L3 attention"
                    icon={AlertTriangle}
                    colorClass="bg-red"
                />
                <StatCard
                    title="Total Reports"
                    value="148"
                    subtext="Across 8 projects"
                    icon={BarChart3}
                    colorClass="bg-indigo"
                />
            </div>

            <div className="dashboard-sections">
                <div className="glass-panel p-6">
                    <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
                    <div className="activity-list">
                        {[1, 2, 3, 4, 5].map((i) => (
                            <div key={i} className="activity-item">
                                <div className="avatar-small">
                                    JD
                                </div>
                                <div className="activity-details">
                                    <p>
                                        John Doe submitted
                                        <Link to="/report/102" className="font-semibold text-indigo-600 hover:underline ml-1">
                                            "Monthly MIS Report"
                                        </Link>
                                    </p>
                                    <p className="activity-meta">Project: Neo • 2 hours ago</p>
                                </div>
                                <span className="badge badge-success">
                                    Submitted
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="glass-panel p-6">
                    <h3 className="text-lg font-semibold mb-4">Upcoming Deadlines</h3>
                    <div className="upcoming-list">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="deadline-item border-amber">
                                <Link to="/report/101" className="text-sm font-medium hover:text-indigo-600 hover:underline">
                                    Daily Generation Report
                                </Link>
                                <p className="activity-meta">Due: Today, 5:00 PM</p>
                            </div>
                        ))}
                        <div className="deadline-item border-indigo">
                            <Link to="/report/103" className="text-sm font-medium hover:text-indigo-600 hover:underline">
                                Weekly Status Update
                            </Link>
                            <p className="activity-meta">Due: Tomorrow, 10:00 AM</p>
                        </div>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
};

export default Dashboard;
