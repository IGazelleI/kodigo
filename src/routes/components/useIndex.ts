import { createContext, useContext, type Dispatch, type RefObject, type SetStateAction } from 'react';
import * as monaco from 'monaco-editor/esm/vs/editor/editor.api';

// Supported Languages
export const SupportedLanguages = [
    {
        id: 'php',
        name: 'PHP'
    },
    {
        id: 'js',
        name: 'Javascript'
    }
] as const;

// Default Content
export const LanguageDefaultContent = {
    php: [
        '<?php',
        '\necho "Hello World";\n',
        '?>'
    ].join('\n'),
    js: [
        'console.log("Hello world!");',
    ].join('\n'),
}

// Index Context Type
export interface IndexContextType {
    language: typeof SupportedLanguages[number]
    setLanguage: Dispatch<SetStateAction<typeof SupportedLanguages[number]>>
    editorRef: RefObject<monaco.editor.IStandaloneCodeEditor | null>
    output?: {
        Stdout: string
        Stderr: string
        ExitCode: number
        TimedOut: boolean
        Error: string
        duration: number
    }
    setOutput: Dispatch<SetStateAction<{
        Stdout: string
        Stderr: string
        ExitCode: number
        TimedOut: boolean
        Error: string
        duration: number
    } | undefined>>
}

// Index Context
export const IndexContext = createContext<IndexContextType | null>(null);

// Index Hook
export const useIndex = () => {
    const context = useContext(IndexContext);
    if (!context) {
        throw new Error('useIndex must be used inside IndexProvider');
    }
    return context;
}