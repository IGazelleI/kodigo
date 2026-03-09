import axios from '../utilities/axios';
import type { GraphQLRequest } from '../types';

// GraphgQL Hook
export default function useGraphQL() {
    
    // Fetch
    const request = (payload: GraphQLRequest) => {
        return axios.post('/graphql/', payload);
    };

    // Return
    return {
        request
    };
}