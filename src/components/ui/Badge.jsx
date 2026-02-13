import React from 'react';

const Badge = ({ status }) => {
    const getStatusClass = (status) => {
        switch (status.toLowerCase()) {
            case 'approved': return 'status-chip-success';
            case 'pending': return 'status-chip-warning';
            case 'rejected': return 'status-chip-danger';
            case 'due': return 'status-chip-warning';
            case 'submitted': return 'status-chip-info';
            case 'upcoming': return 'status-chip-neutral';
            default: return 'status-chip-neutral';
        }
    };

    return (
        <span className={`status-chip ${getStatusClass(status)}`}>
            <span className="status-dot"></span>
            {status}
        </span>
    );
};

export default Badge;
