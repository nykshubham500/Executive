import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

const ReviewModal = ({ isOpen, onClose, reportTitle, onSubmit }) => {
    const [comment, setComment] = useState('');
    const [error, setError] = useState('');
    const [isRejecting, setIsRejecting] = useState(false);

    useEffect(() => {
        if (!isOpen) {
            setComment('');
            setError('');
            setIsRejecting(false);
        }
    }, [isOpen]);

    if (!isOpen) return null;

    const handleApprove = () => {
        onSubmit('approve', comment.trim());
        onClose();
    };

    const handleReject = () => {
        if (!isRejecting) {
            setIsRejecting(true);
            return;
        }
        if (!comment.trim()) {
            setError('Comment is required to reject this report.');
            return;
        }
        onSubmit('reject', comment.trim());
        onClose();
    };

    return (
        <div className="review-modal-overlay" onClick={onClose}>
            <div
                className="review-modal-container"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="review-modal-header">
                    <div>
                        <h3>Review Submission</h3>
                        <p>Please review the report and choose to approve or reject.</p>
                    </div>
                    <button
                        onClick={onClose}
                        className="review-modal-close"
                        type="button"
                    >
                        <X size={18} />
                    </button>
                </div>

                <div className="review-modal-body">
                    <div className="review-modal-row">
                        <span className="label">Report</span>
                        <span className="value">{reportTitle || 'Report'}</span>
                    </div>

                    {isRejecting && (
                        <div className="review-modal-field">
                            <label>
                                Comment <span className="hint">(required for rejection)</span>
                            </label>
                            <textarea
                                placeholder="Add any review comments or rejection reason..."
                                value={comment}
                                onChange={(e) => { setComment(e.target.value); setError(''); }}
                            />
                            {error && (
                                <p className="error-text">{error}</p>
                            )}
                        </div>
                    )}
                </div>

                <div className="review-modal-footer">
                    <button
                        type="button"
                        className="btn-outline-danger"
                        onClick={handleReject}
                    >
                        Reject
                    </button>
                    <button
                        type="button"
                        className="btn-primary"
                        onClick={handleApprove}
                    >
                        Approve
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ReviewModal;
