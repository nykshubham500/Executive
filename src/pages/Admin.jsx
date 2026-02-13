import React, { useState } from 'react';
import MainLayout from '../components/layout/MainLayout';
import { Settings, Users } from 'lucide-react';
import './Admin.css';

const Admin = () => {
    const [activeTab, setActiveTab] = useState('users');

    return (
        <MainLayout title="Admin Configuration">
            <div className="admin-container">
                <div className="admin-sidebar glass-panel">
                    <button
                        className={`admin-nav-item ${activeTab === 'users' ? 'active' : ''}`}
                        onClick={() => setActiveTab('users')}
                    >
                        <Users size={18} /> Users & Roles
                    </button>
                    <button
                        className={`admin-nav-item ${activeTab === 'settings' ? 'active' : ''}`}
                        onClick={() => setActiveTab('settings')}
                    >
                        <Settings size={18} /> General Settings
                    </button>
                </div>

                <div className="admin-content glass-panel p-6">
                    <div className="flex flex-col items-center justify-center h-64 text-slate-500 animate-fade-in">
                        <Settings size={48} className="mb-4 opacity-50" />
                        <p>
                            {activeTab === 'users'
                                ? 'User and role management configuration will appear here.'
                                : 'General platform settings configuration will appear here.'}
                        </p>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
};

export default Admin;
