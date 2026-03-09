import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider, createRouter } from '@tanstack/react-router';
import { routeTree } from './routeTree.gen';
import './index.css';

// Register the router instance
declare module '@tanstack/react-router' {
    interface Register {
        router: typeof router
    }
};

// Create a new router instance
const router = createRouter({ routeTree });

// Render
createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <RouterProvider
            router={ router }
        />
    </StrictMode>
);