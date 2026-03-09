import type { ReactElement } from 'react';
import { useIndex } from './useIndex';

// Index Output Props Interface
interface IndexOutputProps {
    className: string
}

// Export
export default function IndexOutput({ className }: IndexOutputProps): ReactElement {

    // Hooks
    const { output } = useIndex();

    // Return
    return (
        <div className={className}>
            {output ? (
                <>
                    <h5>
                        {output?.Stdout ?? output?.Error}
                    </h5>
                    <p className="text-gray-400 mt-6">
                        Execution completed at {Math.round(output.duration / 1000)} seconds.
                    </p>
                </>
            ) : (
                <p className="text-gray-400">
                    The output of your code will be displayed here
                </p>
            )}
        </div>
    );
}