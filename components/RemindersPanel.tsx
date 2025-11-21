import React, { useState } from 'react';
import { Reminder, Subject, ItemType, Theme } from '../types';
import { EmptyState } from './EmptyState';

interface RemindersPanelProps {
    reminders: Reminder[];
    subjects: Subject[];
    onAddReminder: (reminder: Omit<Reminder, 'id' | 'createdAt'>) => void;
    onDeleteReminder: (id: string) => void;
    theme: Theme;
}

const ReminderForm: React.FC<{ subjects: Subject[]; onAddReminder: (reminder: Omit<Reminder, 'id' | 'createdAt'>) => void; theme: Theme }> = ({ subjects, onAddReminder, theme }) => {
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [subjectId, setSubjectId] = useState('');
    const [dueDate, setDueDate] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!title.trim() || !subjectId || !dueDate) return;
        const subjectName = subjects.find(s => s.id === subjectId)?.title || '';
        
        onAddReminder({
            type: ItemType.Reminder,
            title,
            content,
            subjectId,
            subjectName,
            dueDate,
        });

        setTitle('');
        setContent('');
        setSubjectId('');
        setDueDate('');
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label htmlFor="reminder-subject" className="block text-sm font-medium text-gray-700 mb-1">Disciplina</label>
                    <select id="reminder-subject" value={subjectId} onChange={(e) => setSubjectId(e.target.value)} className="w-full p-3 border border-gray-300 rounded-lg bg-white focus:ring-indigo-500 focus:border-indigo-500" required>
                        <option value="" disabled>Selecione uma disciplina</option>
                        {subjects.map(s => <option key={s.id} value={s.id}>{s.title}</option>)}
                    </select>
                </div>
                <div>
                    <label htmlFor="reminder-title" className="block text-sm font-medium text-gray-700 mb-1">Lembrete</label>
                    <input type="text" id="reminder-title" value={title} onChange={(e) => setTitle(e.target.value)} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500" placeholder="Ex: Prova de Cálculo" required />
                </div>
             </div>
             <div>
                <label htmlFor="reminder-content" className="block text-sm font-medium text-gray-700 mb-1">Observações</label>
                <textarea id="reminder-content" value={content} onChange={(e) => setContent(e.target.value)} rows={3} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500" placeholder="Detalhes adicionais..."></textarea>
             </div>
             <div>
                <label htmlFor="reminder-due" className="block text-sm font-medium text-gray-700 mb-1">Data do Evento</label>
                <input type="date" id="reminder-due" value={dueDate} onChange={(e) => setDueDate(e.target.value)} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500" required />
             </div>
             <button 
                type="submit" 
                style={{ background: theme.primaryGradient }}
                className="btn-primary w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 text-white font-semibold rounded-lg shadow-md hover:scale-105 transform transition-transform duration-300 disabled:opacity-50">
                🔔 Criar Lembrete
            </button>
        </form>
    );
};

export const RemindersPanel: React.FC<RemindersPanelProps> = ({ reminders, subjects, onAddReminder, onDeleteReminder, theme }) => {
    const sortedReminders = [...reminders].sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime());

    const formatDate = (dateString?: string) => {
        if (!dateString) return '';
        const date = new Date(dateString);
        return new Intl.DateTimeFormat('pt-BR', { timeZone: 'UTC' }).format(date);
    };

    return (
        <div className="space-y-6">
            <div className="content-card bg-white rounded-2xl p-6 sm:p-8 shadow-xl">
                <h2 className="section-title text-2xl font-bold text-gray-800 mb-4">⏰ Novo Lembrete</h2>
                <ReminderForm subjects={subjects} onAddReminder={onAddReminder} theme={theme} />
            </div>
            <div className="content-card bg-white rounded-2xl p-6 sm:p-8 shadow-xl">
                <h2 className="section-title text-2xl font-bold text-gray-800 mb-4">🔔 Meus Lembretes</h2>
                {sortedReminders.length > 0 ? (
                    <div className="space-y-4">
                        {sortedReminders.map(reminder => (
                            <div key={reminder.id} className="item-card bg-gray-50 rounded-lg p-5">
                                <div className="item-header flex justify-between items-start gap-4 mb-2">
                                    <h3 className="item-title font-semibold text-lg text-gray-800">{reminder.title}</h3>
                                    <span className="item-badge text-xs font-semibold px-2.5 py-1 bg-yellow-100 text-yellow-800 rounded-full whitespace-nowrap">{reminder.subjectName}</span>
                                </div>
                                {reminder.content && <p className="item-content text-gray-600 text-sm mb-3">{reminder.content}</p>}
                                <div className="item-meta flex justify-between items-center text-xs text-gray-500">
                                  <div>
                                    <span className="font-semibold text-gray-700">📅 Evento em: {formatDate(reminder.dueDate)}</span>
                                    <span className="ml-4">🕒 Criado em: {new Intl.DateTimeFormat('pt-BR').format(new Date(reminder.createdAt))}</span>
                                  </div>
                                    <button onClick={() => onDeleteReminder(reminder.id)} className="text-xs px-3 py-1 bg-red-100 text-red-700 font-semibold rounded-md hover:bg-red-200 transition">
                                        🗑️ Excluir
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <EmptyState icon="⏰" text="Nenhum lembrete criado ainda." />
                )}
            </div>
        </div>
    );
};