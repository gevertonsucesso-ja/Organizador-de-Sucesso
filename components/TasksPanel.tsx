import React, { useState } from 'react';
import { Task, Subject, ItemType, Theme } from '../types';
import { EmptyState } from './EmptyState';

interface TasksPanelProps {
    tasks: Task[];
    subjects: Subject[];
    onAddTask: (task: Omit<Task, 'id' | 'createdAt'>) => void;
    onDeleteTask: (id: string) => void;
    onToggleTask: (id: string) => void;
    theme: Theme;
}

const TaskForm: React.FC<{ subjects: Subject[]; onAddTask: (task: Omit<Task, 'id' | 'createdAt'>) => void; theme: Theme; }> = ({ subjects, onAddTask, theme }) => {
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [subjectId, setSubjectId] = useState('');
    const [dueDate, setDueDate] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!title.trim() || !subjectId) return;
        const subjectName = subjects.find(s => s.id === subjectId)?.title || '';
        
        onAddTask({
            type: ItemType.Task,
            title,
            content,
            subjectId,
            subjectName,
            dueDate,
            completed: false,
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
                    <label htmlFor="task-subject" className="block text-sm font-medium text-gray-700 mb-1">Disciplina</label>
                    <select id="task-subject" value={subjectId} onChange={(e) => setSubjectId(e.target.value)} className="w-full p-3 border border-gray-300 rounded-lg bg-white focus:ring-indigo-500 focus:border-indigo-500" required>
                        <option value="" disabled>Selecione uma disciplina</option>
                        {subjects.map(s => <option key={s.id} value={s.id}>{s.title}</option>)}
                    </select>
                </div>
                <div>
                    <label htmlFor="task-title" className="block text-sm font-medium text-gray-700 mb-1">Título da Tarefa</label>
                    <input type="text" id="task-title" value={title} onChange={(e) => setTitle(e.target.value)} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500" placeholder="Ex: Resolver lista de exercícios" required />
                </div>
             </div>
             <div>
                <label htmlFor="task-content" className="block text-sm font-medium text-gray-700 mb-1">Descrição</label>
                <textarea id="task-content" value={content} onChange={(e) => setContent(e.target.value)} rows={3} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500" placeholder="Detalhes da tarefa..."></textarea>
             </div>
             <div>
                <label htmlFor="task-due" className="block text-sm font-medium text-gray-700 mb-1">Data de Entrega</label>
                <input type="date" id="task-due" value={dueDate} onChange={(e) => setDueDate(e.target.value)} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500" />
             </div>
             <button 
                type="submit" 
                style={{ background: theme.primaryGradient }}
                className="btn-primary w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 text-white font-semibold rounded-lg shadow-md hover:scale-105 transform transition-transform duration-300 disabled:opacity-50">
                ✅ Adicionar Tarefa
            </button>
        </form>
    );
};

export const TasksPanel: React.FC<TasksPanelProps> = ({ tasks, subjects, onAddTask, onDeleteTask, onToggleTask, theme }) => {
    const sortedTasks = [...tasks].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    
    const formatDate = (dateString?: string) => {
        if (!dateString) return '';
        const date = new Date(dateString);
        return new Intl.DateTimeFormat('pt-BR', { timeZone: 'UTC' }).format(date);
    };

    return (
        <div className="space-y-6">
            <div className="content-card bg-white rounded-2xl p-6 sm:p-8 shadow-xl">
                <h2 className="section-title text-2xl font-bold text-gray-800 mb-4">➕ Nova Tarefa</h2>
                <TaskForm subjects={subjects} onAddTask={onAddTask} theme={theme} />
            </div>
            <div className="content-card bg-white rounded-2xl p-6 sm:p-8 shadow-xl">
                <h2 className="section-title text-2xl font-bold text-gray-800 mb-4">📋 Minhas Tarefas</h2>
                {sortedTasks.length > 0 ? (
                    <div className="space-y-4">
                        {sortedTasks.map(task => (
                            <div key={task.id} className={`item-card bg-gray-50 rounded-lg p-5 transition-opacity duration-300 ${task.completed ? 'opacity-60' : ''}`}>
                                <div className="item-header flex justify-between items-start gap-4 mb-2">
                                    <h3 className={`item-title font-semibold text-lg text-gray-800 ${task.completed ? 'line-through' : ''}`}>
                                        {task.completed ? '✅ ' : ''}{task.title}
                                    </h3>
                                    <span className="item-badge text-xs font-semibold px-2.5 py-1 bg-blue-100 text-blue-800 rounded-full whitespace-nowrap">{task.subjectName}</span>
                                </div>
                                {task.content && <p className="item-content text-gray-600 text-sm mb-3">{task.content}</p>}
                                <div className="item-meta flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-500 mb-3">
                                    {task.dueDate && <span>📅 Entrega: {formatDate(task.dueDate)}</span>}
                                    <span>🕒 Criado em: {formatDate(task.createdAt)}</span>
                                </div>
                                <div className="item-actions flex gap-2">
                                    <button onClick={() => onToggleTask(task.id)} className="text-xs px-3 py-1 bg-gray-200 text-gray-800 font-semibold rounded-md hover:bg-gray-300 transition">
                                        {task.completed ? '↩️ Reabrir' : '✅ Concluir'}
                                    </button>
                                    <button onClick={() => onDeleteTask(task.id)} className="text-xs px-3 py-1 bg-red-100 text-red-700 font-semibold rounded-md hover:bg-red-200 transition">
                                        🗑️ Excluir
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <EmptyState icon="📋" text="Nenhuma tarefa criada ainda." />
                )}
            </div>
        </div>
    );
};