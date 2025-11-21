import React from 'react';
import { Tab, Theme } from '../types';

interface TabsProps {
    activeTab: Tab;
    setActiveTab: (tab: Tab) => void;
    theme: Theme;
}

const TABS: { id: Tab, label: string, icon: string }[] = [
    { id: 'subjects', label: 'Disciplinas', icon: '📚' },
    { id: 'tasks', label: 'Tarefas', icon: '📋' },
    { id: 'notes', label: 'Anotações', icon: '📝' },
    { id: 'reminders', label: 'Lembretes', icon: '⏰' },
    { id: 'quick-access', label: 'Acesso Rápido', icon: '🚀' },
];

export const Tabs: React.FC<TabsProps> = ({ activeTab, setActiveTab, theme }) => {
    return (
        <nav 
            className="nav-tabs flex gap-2 p-2 rounded-2xl mb-6 shadow-md overflow-x-auto"
            style={{ background: theme.surface }}
        >
            {TABS.map(({ id, label, icon }) => (
                <button
                    key={id}
                    onClick={() => setActiveTab(id)}
                    className={`nav-tab flex-1 min-w-[120px] p-3 rounded-xl text-sm font-semibold transition-all duration-300 flex items-center justify-center gap-2 whitespace-nowrap ${
                        activeTab !== id ? 'hover:bg-gray-100' : ''
                    }`}
                    style={
                        activeTab === id
                            ? { background: theme.primaryGradient, color: 'white' }
                            : { color: theme.textSecondary }
                    }
                >
                    <span className="text-lg">{icon}</span>
                    <span>{label}</span>
                </button>
            ))}
        </nav>
    );
};