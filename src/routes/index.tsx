import { createFileRoute } from '@tanstack/react-router'
import Index from './components';

// Export
export const Route = createFileRoute('/')({
    component: Index
});