import axios from 'axios';

// Export
export default axios.create({
    baseURL: import.meta.env.VITE_BACKEND_ENDPOINT,
    headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json'
    }
});