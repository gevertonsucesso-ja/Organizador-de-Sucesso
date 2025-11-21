import React, { useState, useMemo, useCallback, useEffect } from 'react';
import { AcademicItem, Subject, Tab, Task, Note, Reminder, Theme } from './types';
import { Header } from './components/Header';
import { Tabs } from './components/Tabs';
import { SubjectsPanel } from './components/SubjectsPanel';
import { TasksPanel } from './components/TasksPanel';
import { NotesPanel } from './components/NotesPanel';
import { RemindersPanel } from './components/RemindersPanel';
import { QuickAccessPanel } from './components/QuickAccessPanel';
import { THEMES } from './constants';

const ACADEMIC_PANEL_DATA_KEY = 'academic-panel-items';

const loadItemsFromLocalStorage = (): AcademicItem[] => {
    try {
        const savedItems = localStorage.getItem(ACADEMIC_PANEL_DATA_KEY);
        if (savedItems) {
            return JSON.parse(savedItems);
        }
    } catch (error) {
        console.error("Failed to load or parse items from localStorage", error);
    }
    // For a new user, start with a completely empty array.
    return [];
};


const App: React.FC = () => {
    const [items, setItems] = useState<AcademicItem[]>(loadItemsFromLocalStorage);
    const [activeTab, setActiveTab] = useState<Tab>('subjects');
    const [theme, setTheme] = useState<Theme>(THEMES[0]);

    useEffect(() => {
        document.body.style.backgroundColor = theme.background;
    }, [theme]);

    // Save items to localStorage whenever they change
    useEffect(() => {
        try {
            localStorage.setItem(ACADEMIC_PANEL_DATA_KEY, JSON.stringify(items));
        } catch (error) {
            console.error("Failed to save items to localStorage", error);
        }
    }, [items]);

    const studentInfo = {
        name: 'ORGANIZADOR SEMANAL DE SUCESSO',
        course: 'SEU SUCESSO COMEÇA AQUI!',
    };

    const stats = useMemo(() => {
        const activeTasks = items.filter(i => i.type === 'task' && !(i as Task).completed).length;
        const notes = items.filter(i => i.type === 'note').length;
        const subjects = items.filter(i => i.type === 'subject').length;
        return { activeTasks, notes, subjects };
    }, [items]);

    const subjects = useMemo(() => items.filter(i => i.type === 'subject') as Subject[], [items]);
    const tasks = useMemo(() => items.filter(i => i.type === 'task') as Task[], [items]);
    const notes = useMemo(() => items.filter(i => i.type === 'note') as Note[], [items]);
    const reminders = useMemo(() => items.filter(i => i.type === 'reminder') as Reminder[], [items]);

    const addItem = useCallback((itemData: Omit<AcademicItem, 'id' | 'createdAt'>) => {
        const newItem: AcademicItem = {
            ...itemData,
            id: Date.now().toString(),
            createdAt: new Date().toISOString(),
        } as AcademicItem;
        setItems(prevItems => [...prevItems, newItem]);
    }, []);

    const deleteItem = useCallback((id: string) => {
        setItems(prevItems => prevItems.filter(item => item.id !== id));
    }, []);

    const updateItem = useCallback((updatedItem: AcademicItem) => {
        setItems(prevItems => prevItems.map(item => item.id === updatedItem.id ? updatedItem : item));
    }, []);

    const toggleTaskCompletion = useCallback((id: string) => {
        const task = items.find(item => item.id === id && item.type === 'task') as Task | undefined;
        if (task) {
            updateItem({ ...task, completed: !task.completed });
        }
    }, [items, updateItem]);

    const renderPanel = () => {
        switch (activeTab) {
            case 'subjects':
                return <SubjectsPanel subjects={subjects} onAddSubject={addItem} onDeleteSubject={deleteItem} onUpdateSubject={updateItem} theme={theme} />;
            case 'tasks':
                return <TasksPanel tasks={tasks} subjects={subjects} onAddTask={addItem} onDeleteTask={deleteItem} onToggleTask={toggleTaskCompletion} theme={theme} />;
            case 'notes':
                return <NotesPanel notes={notes} subjects={subjects} onAddNote={addItem} onDeleteNote={deleteItem} theme={theme} />;
            case 'reminders':
                return <RemindersPanel reminders={reminders} subjects={subjects} onAddReminder={addItem} onDeleteReminder={deleteItem} theme={theme} />;
            case 'quick-access':
                return <QuickAccessPanel />;
            default:
                return null;
        }
    };

    return (
        <div style={{ background: theme.primaryGradient }} className="min-h-screen">
            <div className="app-container max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
                <Header 
                    studentInfo={studentInfo} 
                    stats={stats} 
                    theme={theme}
                    themes={THEMES}
                    setTheme={setTheme}
                />
                <Tabs activeTab={activeTab} setActiveTab={setActiveTab} theme={theme} />
                <main>
                    {renderPanel()}
                </main>
            </div>
        </div>
    );
};

export default App;