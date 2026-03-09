import { useRef, useState, type ReactElement } from 'react';
import * as monaco from 'monaco-editor/esm/vs/editor/editor.api';
import Actions from './Actions';
import Editor from './Editor';
import Output from './Output';
import { IndexContext, type IndexContextType, SupportedLanguages } from './useIndex';

// Export
export default function Index(): ReactElement {

    // States
    const [language, setLanguage] = useState<typeof SupportedLanguages[number]>({
        id: 'php',
        name: 'PHP'
    });
    const [output, setOutput] = useState<IndexContextType['output']>();

    // References
    const editorRef = useRef<monaco.editor.IStandaloneCodeEditor>(null);

    // Return
    return (
        <IndexContext.Provider value={{ language, setLanguage, editorRef, output, setOutput }}>
            <Actions />
            <div className="flex">
                <Editor className="w-5/8 h-screen" />
                <Output className="border-l w-3/8 p-3" />
            </div>
        </IndexContext.Provider>
    );
}