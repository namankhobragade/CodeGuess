import { Code, Languages, FileJson, Braces, BrainCircuit, Bot, Database, Terminal, Settings,type LucideIcon } from 'lucide-react';

// A generic icon for languages that don't have a specific one
const GenericCodeIcon = Code;

export type Language = {
    name: string;
    value: string;
    icon: LucideIcon;
};

export const languages: Language[] = [
    { name: 'JavaScript', value: 'javascript', icon: Languages },
    { name: 'Python', value: 'python', icon: Bot },
    { name: 'Java', value: 'java', icon: Braces },
    { name: 'C++', value: 'cpp', icon: Braces },
    { name: 'Ruby', value: 'ruby', icon: GenericCodeIcon },
    { name: 'Go', value: 'go', icon: GenericCodeIcon },
    { name: 'Swift', value: 'swift', icon: GenericCodeIcon },
    { name: 'PHP', value: 'php', icon: GenericCodeIcon },
    { name: 'HTML/CSS', value: 'html', icon: Code },
    { name: 'TypeScript', value: 'typescript', icon: Languages },
    { name: 'Rust', value: 'rust', icon: Settings },
    { name: 'Kotlin', value: 'kotlin', icon: GenericCodeIcon },
    { name: 'Scala', value: 'scala', icon: GenericCodeIcon },
    { name: 'Lua', value: 'lua', icon: GenericCodeIcon },
    { name: 'SQL', value: 'sql', icon: Database },
    { name: 'Objective-C', value: 'objectivec', icon: Braces },
    { name: 'Shell Script', value: 'shell', icon: Terminal },
    { name: 'R', value: 'r', icon: GenericCodeIcon },
    { name: 'Dart', value: 'dart', icon: GenericCodeIcon },
    { name: 'Haskell', value: 'haskell', icon: GenericCodeIcon },
    { name: 'Perl', value: 'perl', icon: GenericCodeIcon },
    { name: 'Matlab', value: 'matlab', icon: GenericCodeIcon },
    { name: 'Elixir', value: 'elixir', icon: GenericCodeIcon },
    { name: 'C#', value: 'csharp', icon: Braces },
    { name: 'F#', value: 'fsharp', icon: GenericCodeIcon },
    { name: 'VHDL', value: 'vhdl', icon: BrainCircuit },
    { name: 'COBOL', value: 'cobol', icon: GenericCodeIcon },
    { name: 'Visual Basic', value: 'vbnet', icon: GenericCodeIcon },
    { name: 'Assembly', value: 'assembly', icon: BrainCircuit },
    { name: 'Julia', value: 'julia', icon: GenericCodeIcon },
    { name: 'Crystal', value: 'crystal', icon: GenericCodeIcon },
    { name: 'Groovy', value: 'groovy', icon: GenericCodeIcon },
];

export const popularLanguages: Language[] = [
    languages.find(l => l.value === 'javascript')!,
    languages.find(l => l.value === 'python')!,
    languages.find(l => l.value === 'java')!,
    languages.find(l => l.value === 'typescript')!,
    languages.find(l => l.value === 'csharp')!,
    languages.find(l => l.value === 'go')!,
    languages.find(l => l.value === 'rust')!,
    languages.find(l => l.value === 'sql')!,
];
