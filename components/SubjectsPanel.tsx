import React, { useState, useEffect } from 'react';
import { Subject, Day, ItemType, SubjectLink, Theme } from '../types';
import { SUBJECT_COLORS, DAYS_OF_WEEK } from '../constants';
import { EmptyState } from './EmptyState';

interface SubjectsPanelProps {
    subjects: Subject[];
    onAddSubject: (subject: Omit<Subject, 'id' | 'createdAt'>) => void;
    onDeleteSubject: (id: string) => void;
    onUpdateSubject: (subject: Subject) => void;
    theme: Theme;
}

type LinkInput = Omit<SubjectLink, 'id'>;

const SubjectForm: React.FC<{ onAddSubject: (subject: Omit<Subject, 'id' | 'createdAt'>) => void; theme: Theme }> = ({ onAddSubject, theme }) => {
    const [title, setTitle] = useState('');
    const [time, setTime] = useState('');
    const [selectedDays, setSelectedDays] = useState<Set<Day>>(new Set());
    const [selectedColor, setSelectedColor] = useState(SUBJECT_COLORS[0]);
    
    // Link Management State
    const [links, setLinks] = useState<SubjectLink[]>([]);
    const [currentLink, setCurrentLink] = useState<LinkInput>({ name: '', type: '', url: '' });

    const handleDayChange = (day: Day) => {
        const newSelectedDays = new Set(selectedDays);
        if (newSelectedDays.has(day)) {
            newSelectedDays.delete(day);
        } else {
            newSelectedDays.add(day);
        }
        setSelectedDays(newSelectedDays);
    };

    const handleAddLink = () => {
        if (!currentLink.name.trim() || !currentLink.type || !currentLink.url.trim()) return;
        setLinks([...links, { ...currentLink, id: Date.now().toString() }]);
        setCurrentLink({ name: '', type: '', url: '' });
    };

    const handleRemoveLink = (id: string) => {
        setLinks(links.filter(link => link.id !== id));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!title.trim()) return;

        onAddSubject({
            type: ItemType.Subject,
            title: title.trim(),
            scheduleDays: Array.from(selectedDays),
            color: selectedColor,
            time: time || undefined,
            links: links,
        });

        setTitle('');
        setTime('');
        setSelectedDays(new Set());
        setSelectedColor(SUBJECT_COLORS[0]);
        setLinks([]);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label htmlFor="subject-title" className="block text-sm font-medium text-gray-700 mb-1">Nome da Disciplina</label>
                    <input type="text" id="subject-title" value={title} onChange={(e) => setTitle(e.target.value)} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500" placeholder="Ex: Cálculo I" required />
                </div>
                 <div>
                    <label htmlFor="subject-time" className="block text-sm font-medium text-gray-700 mb-1">Horário (Opcional)</label>
                    <input type="time" id="subject-time" value={time} onChange={(e) => setTime(e.target.value)} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500" />
                </div>
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Dias da Semana</label>
                <div className="flex flex-wrap gap-x-4 gap-y-2">
                    {DAYS_OF_WEEK.map(({ id, label }) => (
                        <div key={id} className="flex items-center">
                            <input type="checkbox" id={`day-${id}`} value={id} checked={selectedDays.has(id)} onChange={() => handleDayChange(id)} className="h-4 w-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500" />
                            <label htmlFor={`day-${id}`} className="ml-2 text-sm text-gray-700">{label}</label>
                        </div>
                    ))}
                </div>
            </div>
            
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Cor da Disciplina</label>
                <div className="flex gap-3 flex-wrap">
                    {SUBJECT_COLORS.map(color => (
                        <button type="button" key={color} onClick={() => setSelectedColor(color)} className={`w-10 h-10 rounded-full border-2 transition-transform duration-200 ${selectedColor === color ? 'border-indigo-600 scale-110 ring-2 ring-offset-2 ring-indigo-500' : 'border-transparent'}`} style={{ backgroundColor: color }}></button>
                    ))}
                </div>
            </div>

            {/* Link Management Section */}
            <div className="space-y-4 rounded-lg border border-gray-200 p-4">
                 <h3 className="text-sm font-medium text-gray-700">Links da Disciplina (Opcional)</h3>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
                    <input type="text" value={currentLink.name} onChange={(e) => setCurrentLink({...currentLink, name: e.target.value})} placeholder="Nome do Link (Ex: Sala Virtual)" className="w-full p-2 border border-gray-300 rounded-lg text-sm" />
                    <select value={currentLink.type} onChange={(e) => setCurrentLink({...currentLink, type: e.target.value})} className="w-full p-2 border border-gray-300 rounded-lg bg-white text-sm">
                        <option value="" disabled>Selecione o Tipo</option>
                        <option>YouTube</option><option>Google Meet</option><option>Microsoft Teams</option><option>Zoom</option><option>Google Classroom</option><option>Outro</option>
                    </select>
                    <input type="url" value={currentLink.url} onChange={(e) => setCurrentLink({...currentLink, url: e.target.value})} placeholder="https://..." className="w-full p-2 border border-gray-300 rounded-lg text-sm" />
                </div>
                <button type="button" onClick={handleAddLink} disabled={!currentLink.name.trim() || !currentLink.type || !currentLink.url.trim()} className="text-sm px-4 py-2 bg-indigo-100 text-indigo-700 font-semibold rounded-md hover:bg-indigo-200 transition disabled:opacity-50 disabled:cursor-not-allowed">
                    + Adicionar Link
                </button>
                {links.length > 0 && (
                    <div className="space-y-2 pt-2">
                        {links.map(link => (
                            <div key={link.id} className="flex items-center justify-between bg-gray-50 p-2 rounded-md text-sm">
                                <div>
                                    <span className="font-semibold">{link.name}</span>
                                    <span className="text-gray-500 ml-2">({link.type})</span>
                                </div>
                                <button type="button" onClick={() => handleRemoveLink(link.id)} className="text-red-500 hover:text-red-700 font-bold text-lg">&times;</button>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <button type="submit" 
                style={{ background: theme.primaryGradient }}
                className="btn-primary w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 text-white font-semibold rounded-lg shadow-md hover:scale-105 transform transition-transform duration-300 disabled:opacity-50">
                ✅ Adicionar Disciplina
            </button>
        </form>
    );
};

const EditSubjectModal: React.FC<{ subject: Subject; onClose: () => void; onSave: (subject: Subject) => void; theme: Theme; }> = ({ subject, onClose, onSave, theme }) => {
    const [formData, setFormData] = useState<Subject>(subject);
    const [selectedDays, setSelectedDays] = useState<Set<Day>>(new Set(subject.scheduleDays));
    const [currentLink, setCurrentLink] = useState<LinkInput>({ name: '', type: '', url: '' });


    useEffect(() => {
        setFormData(subject);
        setSelectedDays(new Set(subject.scheduleDays));
    }, [subject]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleDayChange = (day: Day) => {
        const newSelectedDays = new Set(selectedDays);
        if (newSelectedDays.has(day)) {
            newSelectedDays.delete(day);
        } else {
            newSelectedDays.add(day);
        }
        setSelectedDays(newSelectedDays);
    };

    const handleAddLink = () => {
        if (!currentLink.name.trim() || !currentLink.type || !currentLink.url.trim()) return;
        const newLinks = [...(formData.links || []), { ...currentLink, id: Date.now().toString() }];
        setFormData({ ...formData, links: newLinks });
        setCurrentLink({ name: '', type: '', url: '' });
    };

    const handleRemoveLink = (id: string) => {
        const newLinks = formData.links.filter(link => link.id !== id);
        setFormData({ ...formData, links: newLinks });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave({ ...formData, scheduleDays: Array.from(selectedDays) });
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="section-title text-2xl font-bold text-gray-800">✏️ Editar Disciplina</h2>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-800 text-2xl">&times;</button>
                </div>
                <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Form fields identical to SubjectForm but for editing */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label htmlFor="edit-subject-title" className="block text-sm font-medium text-gray-700 mb-1">Nome da Disciplina</label>
                            <input type="text" id="edit-subject-title" name="title" value={formData.title} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg" required />
                        </div>
                        <div>
                            <label htmlFor="edit-subject-time" className="block text-sm font-medium text-gray-700 mb-1">Horário</label>
                            <input type="time" id="edit-subject-time" name="time" value={formData.time || ''} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg" />
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Dias da Semana</label>
                        <div className="flex flex-wrap gap-x-4 gap-y-2">
                            {DAYS_OF_WEEK.map(({ id, label }) => (
                                <div key={id} className="flex items-center">
                                    <input type="checkbox" id={`edit-day-${id}`} value={id} checked={selectedDays.has(id)} onChange={() => handleDayChange(id)} className="h-4 w-4 text-indigo-600 rounded" />
                                    <label htmlFor={`edit-day-${id}`} className="ml-2 text-sm">{label}</label>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Cor</label>
                        <div className="flex gap-3 flex-wrap">
                            {SUBJECT_COLORS.map(color => (
                                <button type="button" key={color} onClick={() => setFormData({ ...formData, color })} className={`w-10 h-10 rounded-full border-2 ${formData.color === color ? 'border-indigo-600 scale-110 ring-2 ring-offset-2 ring-indigo-500' : 'border-transparent'}`} style={{ backgroundColor: color }}></button>
                            ))}
                        </div>
                    </div>
                     <div className="space-y-4 rounded-lg border border-gray-200 p-4">
                        <h3 className="text-sm font-medium text-gray-700">Links da Disciplina</h3>
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
                             <input type="text" value={currentLink.name} onChange={(e) => setCurrentLink({...currentLink, name: e.target.value})} placeholder="Nome do Link" className="w-full p-2 border border-gray-300 rounded-lg text-sm" />
                             <select value={currentLink.type} onChange={(e) => setCurrentLink({...currentLink, type: e.target.value})} className="w-full p-2 border border-gray-300 rounded-lg bg-white text-sm">
                                <option value="" disabled>Selecione o Tipo</option>
                                <option>YouTube</option><option>Google Meet</option><option>Microsoft Teams</option><option>Zoom</option><option>Google Classroom</option><option>Outro</option>
                            </select>
                             <input type="url" value={currentLink.url} onChange={(e) => setCurrentLink({...currentLink, url: e.target.value})} placeholder="https://..." className="w-full p-2 border border-gray-300 rounded-lg text-sm" />
                        </div>
                         <button type="button" onClick={handleAddLink} disabled={!currentLink.name.trim() || !currentLink.type || !currentLink.url.trim()} className="text-sm px-4 py-2 bg-indigo-100 text-indigo-700 font-semibold rounded-md hover:bg-indigo-200 transition disabled:opacity-50 disabled:cursor-not-allowed">
                            + Adicionar Link
                        </button>
                        {(formData.links || []).length > 0 && (
                            <div className="space-y-2 pt-2">
                                {formData.links.map(link => (
                                    <div key={link.id} className="flex items-center justify-between bg-gray-50 p-2 rounded-md text-sm">
                                        <div>
                                            <span className="font-semibold">{link.name}</span>
                                            <span className="text-gray-500 ml-2">({link.type})</span>
                                        </div>
                                        <button type="button" onClick={() => handleRemoveLink(link.id)} className="text-red-500 hover:text-red-700 font-bold text-lg">&times;</button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className="flex justify-end gap-3 pt-4">
                        <button type="button" onClick={onClose} className="px-6 py-3 bg-gray-200 text-gray-800 font-semibold rounded-lg hover:bg-gray-300 transition">Cancelar</button>
                        <button type="submit" 
                            style={{ background: theme.primaryGradient }}
                            className="px-6 py-3 text-white font-semibold rounded-lg shadow-md hover:scale-105 transform transition">
                            💾 Salvar Alterações
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};


const DayGroup: React.FC<{ day: Day; subjects: Subject[]; onDeleteSubject: (id: string) => void; onEditSubject: (subject: Subject) => void; onUpdateSubject: (subject: Subject) => void; theme: Theme; }> = ({ day, subjects, onDeleteSubject, onEditSubject, onUpdateSubject, theme }) => {
    const [isOpen, setIsOpen] = useState(true);

    const dayName = DAYS_OF_WEEK.find(d => d.id === day)?.label + (['Sáb', 'Dom'].includes(day) ? '' : '-feira');
    
    const handleDeleteLink = (subjectToUpdate: Subject, linkIdToDelete: string) => {
        const updatedLinks = subjectToUpdate.links.filter(link => link.id !== linkIdToDelete);
        const updatedSubject = { ...subjectToUpdate, links: updatedLinks };
        onUpdateSubject(updatedSubject);
    };

    return (
        <div className="day-group bg-white rounded-2xl overflow-hidden shadow-lg">
            <button 
                onClick={() => setIsOpen(!isOpen)} 
                style={{ background: theme.primaryGradient }}
                className="day-header w-full flex justify-between items-center p-6 text-white text-left transition-colors duration-300 hover:brightness-110">
                <div>
                    <h3 className="day-name text-xl font-bold">{dayName}</h3>
                    <p className="day-count text-sm opacity-90">{subjects.length} disciplina{subjects.length > 1 ? 's' : ''}</p>
                </div>
                <span className={`day-arrow text-2xl transition-transform duration-300 transform ${isOpen ? 'rotate-180' : 'rotate-0'}`}>▲</span>
            </button>
            {isOpen && (
                <div className="day-subjects p-4 bg-gray-50 space-y-3">
                    {subjects.map(subject => (
                        <div key={subject.id} className="subject-card-compact bg-white rounded-lg p-4 transition-all duration-200 hover:shadow-md hover:translate-x-1" style={{ borderLeft: `4px solid ${subject.color}` }}>
                            <div className="flex items-center gap-3 mb-3">
                                <div className="subject-color-dot w-4 h-4 rounded-full flex-shrink-0" style={{ backgroundColor: subject.color }}></div>
                                <h4 className="subject-name-compact font-semibold text-lg text-gray-800 flex-1">{subject.title}</h4>
                                {subject.time && <span className="text-sm font-medium text-gray-600 bg-gray-200 px-2 py-1 rounded-md">⏰ {subject.time}</span>}
                            </div>
                            
                            {subject.links && subject.links.length > 0 && (
                                <div className="mb-3 space-y-2">
                                    {subject.links.map(link => (
                                        <div key={link.id} className="flex items-center justify-between gap-2">
                                            <a href={link.url} target="_blank" rel="noopener noreferrer" className="flex-grow flex items-center gap-2 text-xs px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full font-medium transition hover:bg-indigo-200 hover:text-indigo-800 min-w-0">
                                                <span className="flex-shrink-0">🔗</span>
                                                <span className="font-semibold truncate flex-shrink min-w-0">{link.name}</span>
                                                <span className="text-indigo-500 truncate hidden sm:inline">({link.type})</span>
                                            </a>
                                            <button 
                                                onClick={() => handleDeleteLink(subject, link.id)} 
                                                className="flex-shrink-0 text-red-500 hover:text-red-700 transition-colors duration-200"
                                                aria-label={`Excluir link ${link.name}`}
                                            >
                                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                                  <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm4 0a1 1 0 012 0v6a1 1 0 11-2 0V8z" clipRule="evenodd" />
                                                </svg>
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            )}

                            <div className="flex gap-2">
                                <button onClick={() => onEditSubject(subject)} className="flex items-center gap-1 text-xs px-3 py-1 bg-gray-200 text-gray-800 font-semibold rounded-md hover:bg-gray-300 transition">
                                    ✏️ Editar
                                </button>
                                <button onClick={() => onDeleteSubject(subject.id)} className="flex items-center gap-1 text-xs px-3 py-1 bg-red-100 text-red-700 font-semibold rounded-md hover:bg-red-200 transition">
                                    🗑️ Excluir
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export const SubjectsPanel: React.FC<SubjectsPanelProps> = ({ subjects, onAddSubject, onDeleteSubject, onUpdateSubject, theme }) => {
    const [editingSubject, setEditingSubject] = useState<Subject | null>(null);

    const dayOrder: Day[] = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

    const subjectsByDay = dayOrder.reduce((acc, day) => {
        const filteredSubjects = subjects.filter(s => s.scheduleDays.includes(day));
        if (filteredSubjects.length > 0) {
            acc[day] = filteredSubjects;
        }
        return acc;
    }, {} as Record<Day, Subject[]>);

    return (
        <div className="space-y-6">
            <div className="content-card bg-white rounded-2xl p-6 sm:p-8 shadow-xl">
                <h2 className="section-title text-2xl font-bold text-gray-800 mb-4">➕ Nova Disciplina</h2>
                <SubjectForm onAddSubject={onAddSubject} theme={theme} />
            </div>
            <div className="content-card bg-white rounded-2xl p-6 sm:p-8 shadow-xl">
                <h2 className="section-title text-2xl font-bold text-gray-800 mb-4">📚 Minhas Disciplinas</h2>
                {Object.keys(subjectsByDay).length > 0 ? (
                    <div className="subjects-grid space-y-4">
                        {(Object.keys(subjectsByDay) as Day[]).map(day => (
                            <DayGroup key={day} day={day} subjects={subjectsByDay[day]} onDeleteSubject={onDeleteSubject} onEditSubject={setEditingSubject} onUpdateSubject={onUpdateSubject} theme={theme} />
                        ))}
                    </div>
                ) : (
                    <EmptyState icon="📚" text="Nenhuma disciplina criada ainda." />
                )}
            </div>
            {editingSubject && (
                <EditSubjectModal
                    subject={editingSubject}
                    onClose={() => setEditingSubject(null)}
                    onSave={(updatedSubject) => {
                        onUpdateSubject(updatedSubject);
                        setEditingSubject(null);
                    }}
                    theme={theme}
                />
            )}
        </div>
    );
};