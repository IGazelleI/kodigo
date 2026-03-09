import { useEffect, useRef, type ReactElement } from 'react';
import * as monaco from 'monaco-editor/esm/vs/editor/editor.api';
import { LanguageDefaultContent, useIndex } from './useIndex';

// Editor Props Interface
interface EditorProps {
    className: string
}

// Export
export default function Editor({ className }: EditorProps): ReactElement {

    // Hooks
    const { language, editorRef } = useIndex();

    // References
    const divRef = useRef<HTMLDivElement>(null);

    // Effects
    useEffect(() => {

        // There is existing
        if (editorRef.current) {
            editorRef.current.setValue(LanguageDefaultContent[language.id]);
        }
        // Create
        else if (divRef.current && !editorRef.current) {
            editorRef.current = monaco.editor.create(divRef.current!, {
                value: LanguageDefaultContent[language.id],
                language: language.id
            });
        }
    }, [language, editorRef]);

    // Return
    return (
        <div
            ref={divRef}
            className={className}
        />
    );
}