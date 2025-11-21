import React from 'react';
import { Theme } from '../types';
import { ThemeSwitcher } from './ThemeSwitcher';

interface HeaderProps {
    studentInfo: {
        name: string;
        course: string;
    };
    stats: {
        activeTasks: number;
        notes: number;
        subjects: number;
    };
    theme: Theme;
    themes: Theme[];
    setTheme: (theme: Theme) => void;
}

const StatCard: React.FC<{ value: number; label: string, theme: Theme }> = ({ value, label, theme }) => (
    <div 
        className="stat-card p-5 rounded-2xl text-white text-center shadow-lg transform hover:scale-105 transition-transform duration-300"
        style={{ background: theme.primaryGradient }}
    >
        <div className="stat-number text-4xl font-bold">{value}</div>
        <div className="stat-label text-sm opacity-90 mt-1">{label}</div>
    </div>
);

export const Header: React.FC<HeaderProps> = ({ studentInfo, stats, theme, themes, setTheme }) => {
    return (
        <header 
            className="app-header relative rounded-2xl p-6 sm:p-8 mb-6 shadow-xl"
            style={{ background: theme.surface, color: theme.text }}
        >
            <div className="absolute top-4 right-4 z-10">
                <ThemeSwitcher themes={themes} onThemeChange={setTheme} />
            </div>
            <div className="user-profile flex flex-col sm:flex-row items-center gap-6 mb-6">
                <div 
                    className="user-avatar w-20 h-20 rounded-full flex items-center justify-center text-4xl flex-shrink-0"
                    style={{ background: theme.primaryGradient }}
                >
                    🎓
                </div>
                <div className="user-info text-center sm:text-left">
                    <h1 className="text-2xl sm:text-3xl font-bold" style={{ color: theme.text }}>{studentInfo.name}</h1>
                    <p className="text-sm mt-1" style={{ color: theme.textSecondary }}>{studentInfo.course}</p>
                </div>
            </div>
            <div className="stats-grid grid grid-cols-1 sm:grid-cols-3 gap-4">
                <StatCard value={stats.activeTasks} label="Tarefas Ativas" theme={theme} />
                <StatCard value={stats.notes} label="Anotações" theme={theme} />
                <StatCard value={stats.subjects} label="Disciplinas" theme={theme} />
            </div>
        </header>
    );
};