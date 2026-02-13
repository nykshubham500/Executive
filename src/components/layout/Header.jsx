import React from 'react';
import { Search, Bell, HelpCircle } from 'lucide-react';
import './Header.css';

const Header = ({ title = "Dashboard" }) => {
    return (
        <header className="header">
            <div className="header-title-container">
                <h2>{title}</h2>
                <span className="header-meta">Welcome back, Shubham</span>
            </div>

            <div className="header-actions">
                <div className="search-container">
                    <Search size={16} className="search-icon" />
                    <input
                        type="text"
                        placeholder="Search reports, projects..."
                        className="search-input"
                    />
                </div>

                <button className="icon-btn">
                    <Bell size={20} />
                    <div className="notification-badge" />
                </button>

                <button className="icon-btn">
                    <HelpCircle size={20} />
                </button>

                <div className="user-profile">
                    <div className="avatar">SN</div>
                    <div className="user-info">
                        <span className="user-name">Shubham Nayak</span>
                        <span className="user-role">Super Admin</span>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
