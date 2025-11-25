import axios from 'axios';
import { API_BASE_URL, TICKETMASTER_API_KEY } from '../utils/constants';

const api = axios.create({
    baseURL: API_BASE_URL,
    params: {
        apikey: TICKETMASTER_API_KEY,
    },
});

export const getEvents = async (keyword = '', city = '', page = 0) => {
    try {
        const response = await api.get('/events.json', {
            params: {
                keyword,
                city,
                page,
                size: 20,
                sort: 'date,asc',
            },
        });
        return response.data._embedded ? response.data._embedded.events : [];
    } catch (error) {
        console.error('Error fetching events:', error);
        return [];
    }
};

export const getEventDetails = async (eventId) => {
    try {
        const response = await api.get(`/events/${eventId}.json`);
        return response.data;
    } catch (error) {
        console.error('Error fetching event details:', error);
        return null;
    }
};
