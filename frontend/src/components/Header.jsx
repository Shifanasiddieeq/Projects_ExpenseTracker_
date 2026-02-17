import React from 'react';
import { Plus } from 'lucide-react';

const Header = ({ onAddProject }) => {
    return (
        <div className="flex items-center justify-between" style={{ marginBottom: '2.5rem' }}>
            <h1 className="text-xl font-bold">Projects</h1>
            <button className="btn btn-primary" onClick={onAddProject}>
                <Plus size={18} /> Add Project
            </button>
        </div>
    );
};

export default Header;
