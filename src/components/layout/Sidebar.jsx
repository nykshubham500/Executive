import React from 'react';
import { LayoutDashboard, FileText, Calendar, Upload, CheckSquare, Settings, LogOut, Folder } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import './Sidebar.css';

const Sidebar = () => {
    const location = useLocation();

    const navItems = [
        { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
        { icon: FileText, label: 'Repository', path: '/repository' },
        { icon: Folder, label: 'Projects', path: '/projects' },
        { icon: Calendar, label: 'Timeline', path: '/timeline' },
        { icon: Upload, label: 'Submit Report', path: '/submit' },
        { icon: CheckSquare, label: 'Approvals', path: '/approvals' },
        { icon: Settings, label: 'Admin', path: '/admin' },
    ];

    const isActive = (path) => location.pathname === path;

    return (
        <aside className="sidebar">
            <div className="logo-container">
                <img
                    src="https://truboardpartners.com/assests/img/logo.png"
                    alt="Truboard Partners"
                    className="logo-img"
                />
            </div>

            <nav className="nav-menu">
                {navItems.map((item) => (
                    <Link
                        key={item.path}
                        to={item.path}
                        className={`nav-item ${isActive(item.path) ? 'active' : ''}`}
                    >
                        <item.icon className="nav-icon" />
                        <span>{item.label}</span>
                        {isActive(item.path) && <div className="active-indicator" />}
                    </Link>
                ))}
            </nav>

            <div className="sidebar-footer">
                <button className="logout-btn">
                    <LogOut size={20} />
                    <span>Sign Out</span>
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
