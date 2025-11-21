import React, { useState } from 'react';
import { Note, Subject, ItemType, Theme } from '../types';
import { EmptyState } from './EmptyState';

interface NotesPanelProps {
    notes: Note[];
    subjects: Subject[];
    onAddNote: (note: Omit<Note, 'id' | 'createdAt'>) => void;
    onDeleteNote: (id: string) => void;
    theme: Theme;
}

const NoteForm: React.FC<{ subjects: Subject[]; onAddNote: (note: Omit<Note, 'id' | 'createdAt'>) => void; theme: Theme }> = ({ subjects, onAddNote, theme }) => {
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [subjectId, setSubjectId] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!title.trim() || !content.trim() || !subjectId) return;
        const subjectName = subjects.find(s => s.id === subjectId)?.title || '';
        
        onAddNote({
            type: ItemType.Note,
            title,
            content,
            subjectId,
            subjectName,
        });

        setTitle('');
        setContent('');
        setSubjectId('');
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label htmlFor="note-subject" className="block text-sm font-medium text-gray-700 mb-1">Disciplina</label>
                    <select id="note-subject" value={subjectId} onChange={(e) => setSubjectId(e.target.value)} className="w-full p-3 border border-gray-300 rounded-lg bg-white focus:ring-indigo-500 focus:border-indigo-500" required>
                        <option value="" disabled>Selecione uma disciplina</option>
                        {subjects.map(s => <option key={s.id} value={s.id}>{s.title}</option>)}
                    </select>
                </div>
                <div>
                    <label htmlFor="note-title" className="block text-sm font-medium text-gray-700 mb-1">Título</label>
                    <input type="text" id="note-title" value={title} onChange={(e) => setTitle(e.target.value)} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500" placeholder="Ex: Resumo da aula 5" required />
                </div>
             </div>
             <div>
                <label htmlFor="note-content" className="block text-sm font-medium text-gray-700 mb-1">Conteúdo</label>
                <textarea id="note-content" value={content} onChange={(e) => setContent(e.target.value)} rows={5} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500" placeholder="Suas anotações..." required></textarea>
             </div>
             <button 
                type="submit" 
                style={{ background: theme.primaryGradient }}
                className="btn-primary w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 text-white font-semibold rounded-lg shadow-md hover:scale-105 transform transition-transform duration-300 disabled:opacity-50">
                💾 Salvar Anotação
            </button>
        </form>
    );
};

export const NotesPanel: React.FC<NotesPanelProps> = ({ notes, subjects, onAddNote, onDeleteNote, theme }) => {
    const sortedNotes = [...notes].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    const formatDate = (dateString?: string) => {
        if (!dateString) return '';
        return new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short', timeStyle: 'short' }).format(new Date(dateString));
    };

    return (
        <div className="space-y-6">
            <div className="content-card bg-white rounded-2xl p-6 sm:p-8 shadow-xl">
                <h2 className="section-title text-2xl font-bold text-gray-800 mb-4">📝 Nova Anotação</h2>
                <NoteForm subjects={subjects} onAddNote={onAddNote} theme={theme} />
            </div>
            <div className="content-card bg-white rounded-2xl p-6 sm:p-8 shadow-xl">
                <h2 className="section-title text-2xl font-bold text-gray-800 mb-4">📚 Minhas Anotações</h2>
                {sortedNotes.length > 0 ? (
                    <div className="space-y-4">
                        {sortedNotes.map(note => (
                            <div key={note.id} className="item-card bg-gray-50 rounded-lg p-5">
                                <div className="item-header flex justify-between items-start gap-4 mb-2">
                                    <h3 className="item-title font-semibold text-lg text-gray-800">{note.title}</h3>
                                    <span className="item-badge text-xs font-semibold px-2.5 py-1 bg-green-100 text-green-800 rounded-full whitespace-nowrap">{note.subjectName}</span>
                                </div>
                                <p className="item-content text-gray-600 text-sm mb-3 whitespace-pre-wrap">{note.content}</p>
                                <div className="item-meta flex justify-between items-center text-xs text-gray-500">
                                    <span>🕒 Criado em: {formatDate(note.createdAt)}</span>
                                    <button onClick={() => onDeleteNote(note.id)} className="text-xs px-3 py-1 bg-red-100 text-red-700 font-semibold rounded-md hover:bg-red-200 transition">
                                        🗑️ Excluir
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <EmptyState icon="📝" text="Nenhuma anotação criada ainda." />
                )}
            </div>
        </div>
    );
};