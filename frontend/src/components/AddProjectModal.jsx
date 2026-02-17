import React, { useState } from 'react';

const AddProjectModal = ({ isOpen, onClose, onAddProject }) => {
    const [name, setName] = useState('');
    const [client, setClient] = useState('');
    const [estimatedBudget, setEstimatedBudget] = useState('');

    if (!isOpen) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        onAddProject({
            name,
            client,
            estimatedBudget: parseFloat(estimatedBudget)
        });
        // Reset form
        setName('');
        setClient('');
        setEstimatedBudget('');
        onClose();
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={e => e.stopPropagation()}>
                <div className="flex justify-between items-center" style={{ marginBottom: '1.5rem' }}>
                    <h2 className="text-lg text-primary">Add Project</h2>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label className="form-label">Project Name</label>
                        <input
                            type="text"
                            className="form-input"
                            placeholder="Enter project name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Client Name</label>
                        <input
                            type="text"
                            className="form-input"
                            placeholder="Enter client name"
                            value={client}
                            onChange={(e) => setClient(e.target.value)}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Estimated Budget (AED)</label>
                        <input
                            type="number"
                            className="form-input"
                            placeholder="0.00"
                            value={estimatedBudget}
                            onChange={(e) => setEstimatedBudget(e.target.value)}
                            required
                            min="0"
                            step="0.01"
                        />
                    </div>

                    <div className="modal-actions">
                        <button type="button" className="btn btn-cancel" onClick={onClose}>
                            Cancel
                        </button>
                        <button type="submit" className="btn btn-submit">
                            Save
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddProjectModal;
