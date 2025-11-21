import { AcademicItem, Day, ItemType, Theme } from "./types";

export const SUBJECT_COLORS = [
    '#3b82f6', // blue-500
    '#10b981', // emerald-500
    '#ef4444', // red-500
    '#f59e0b', // amber-500
    '#8b5cf6', // violet-500
    '#ec4899', // pink-500
];

export const DAYS_OF_WEEK: { id: Day, label: string }[] = [
    { id: 'Dom', label: 'Domingo' },
    { id: 'Seg', label: 'Segunda' },
    { id: 'Ter', label: 'Terça' },
    { id: 'Qua', label: 'Quarta' },
    { id: 'Qui', label: 'Quinta' },
    { id: 'Sex', label: 'Sexta' },
    { id: 'Sáb', label: 'Sábado' },
];

export const THEMES: Theme[] = [
    {
        name: 'Default Indigo',
        primaryGradient: 'linear-gradient(to bottom right, #6366f1, #8b5cf6)',
        background: '#f3f4f6', // gray-100
        surface: '#ffffff',
        text: '#1f2937', // gray-800
        textSecondary: '#6b7280', // gray-500
    },
    {
        name: 'Sunset Orange',
        primaryGradient: 'linear-gradient(to bottom right, #f97316, #ea580c)',
        background: '#fff7ed', // orange-50
        surface: '#ffffff',
        text: '#44403c', // stone-700
        textSecondary: '#78716c', // stone-500
    },
    {
        name: 'Forest Green',
        primaryGradient: 'linear-gradient(to bottom right, #22c55e, #16a34a)',
        background: '#f0fdf4', // green-50
        surface: '#ffffff',
        text: '#1e40af', // blue-800
        textSecondary: '#1d4ed8', // blue-700
    },
    {
        name: 'Midnight Slate',
        primaryGradient: 'linear-gradient(to bottom right, #475569, #1e293b)',
        background: '#f1f5f9', // slate-100
        surface: '#ffffff',
        text: '#0f172a', // slate-900
        textSecondary: '#475569', // slate-600
    },
];


export const MOCK_ITEMS: AcademicItem[] = [
    {
        id: '1',
        type: ItemType.Subject,
        title: 'Cálculo I',
        scheduleDays: ['Seg', 'Qua'],
        color: '#3b82f6',
        time: '08:00',
        links: [
            { id: 'link-1', name: 'Sala Virtual', type: 'Google Meet', url: 'https://meet.google.com' },
            { id: 'link-2', name: 'Playlist Aulas', type: 'YouTube', url: 'https://youtube.com' }
        ],
        createdAt: '2023-10-26T10:00:00Z'
    },
    {
        id: '2',
        type: ItemType.Subject,
        title: 'Física Moderna',
        scheduleDays: ['Ter', 'Qui'],
        color: '#ef4444',
        time: '14:30',
        links: [],
        createdAt: '2023-10-26T11:00:00Z'
    },
    {
        id: '3',
        type: ItemType.Task,
        title: 'Resolver lista de exercícios 1',
        content: 'Resolver os 10 primeiros exercícios do capítulo 3 do livro base.',
        subjectId: '1',
        subjectName: 'Cálculo I',
        dueDate: '2023-11-05',
        completed: false,
        createdAt: '2023-10-26T12:00:00Z'
    },
    {
        id: '4',
        type: ItemType.Task,
        title: 'Ler artigo sobre relatividade',
        content: 'Fazer um resumo de 2 páginas sobre o artigo.',
        subjectId: '2',
        subjectName: 'Física Moderna',
        dueDate: '2023-11-08',
        completed: true,
        createdAt: '2023-10-25T14:00:00Z'
    },
    {
        id: '5',
        type: ItemType.Note,
        title: 'Resumo da Aula 5',
        content: 'O professor explicou o conceito de limites e derivadas...',
        subjectId: '1',
        subjectName: 'Cálculo I',
        createdAt: '2023-10-26T15:00:00Z'
    },
     {
        id: '6',
        type: ItemType.Reminder,
        title: 'Prova de Física',
        content: 'Estudar capítulos 4 e 5.',
        subjectId: '2',
        subjectName: 'Física Moderna',
        dueDate: '2023-11-15',
        createdAt: '2023-10-24T18:00:00Z'
    },
];