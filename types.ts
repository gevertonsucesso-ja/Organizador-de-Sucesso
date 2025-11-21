export type Tab = 'subjects' | 'tasks' | 'notes' | 'reminders' | 'quick-access';

export enum ItemType {
    Subject = 'subject',
    Task = 'task',
    Note = 'note',
    Reminder = 'reminder'
}

export type Day = 'Seg' | 'Ter' | 'Qua' | 'Qui' | 'Sex' | 'Sáb' | 'Dom';

export interface BaseItem {
    id: string;
    type: ItemType;
    title: string;
    createdAt: string;
}

export interface SubjectLink {
    id: string;
    name: string;
    type: string;
    url: string;
}

export interface Subject extends BaseItem {
    type: ItemType.Subject;
    scheduleDays: Day[];
    color: string;
    time?: string;
    links: SubjectLink[];
}

export interface Task extends BaseItem {
    type: ItemType.Task;
    content: string;
    subjectId: string;
    subjectName: string;
    dueDate?: string;
    completed: boolean;
}

export interface Note extends BaseItem {
    type: ItemType.Note;
    content: string;
    subjectId: string;
    subjectName: string;
}

export interface Reminder extends BaseItem {
    type: ItemType.Reminder;
    content: string;
    subjectId: string;
    subjectName: string;
    dueDate: string;
}

export type AcademicItem = Subject | Task | Note | Reminder;

export interface Theme {
    name: string;
    primaryGradient: string;
    background: string;
    surface: string;
    text: string;
    textSecondary: string;
}
