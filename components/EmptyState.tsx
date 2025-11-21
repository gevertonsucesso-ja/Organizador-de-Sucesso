
import React from 'react';

interface EmptyStateProps {
    icon: string;
    text: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({ icon, text }) => {
    return (
        <div className="text-center py-16 px-6 text-gray-500">
            <div className="text-6xl mb-4">{icon}</div>
            <p className="text-lg">{text}</p>
        </div>
    );
};
