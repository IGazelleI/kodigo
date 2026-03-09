import { useEffect, useState } from 'react';
import type { ReactElement } from 'react';
import { useGraphQL } from './hooks';

// Export
export default function App(): ReactElement {
    
    // Hooks
    const { request } = useGraphQL();

    // States
    const [languages, setLanguages] = useState<any[]>([]);

    // Effects
    useEffect(() => {
        request({
            query: `
                query {
                    Languages {
                        name
                    }
                }
            `
        })
        .then((res) => {
            setLanguages(res.data.data.Languages);
        });
    }, [request]);

    // Return
    return (
        <>
            <h1 className="text-3xl font-bold underline">
                Languages
            </h1>
            <ul>
                { languages.map(({ name }) => (
                    <li>{ name }</li>
                )) }
            </ul>
        </>
    );
};
