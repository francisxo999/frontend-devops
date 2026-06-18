import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:8085/api/v1' // Asegúrate de que el puerto de tu BFF sea este
});

export const getDashboardData = async () => {
    const response = await api.get('/dashboard');
    return response.data;
};

export const addSong = async (songData) => {
    const response = await api.post('/catalog', songData);
    return response.data;
};

export const updateSong = async (id, songData) => {
    const response = await api.put(`/catalog/${id}`, songData);
    return response.data;
};

export const deleteSong = async (id) => {
    const response = await api.delete(`/catalog/${id}`);
    return response.data;
};

export const registerUser = async (userData) => {
    const response = await api.post('/users/register', userData);
    return response.data;
};

export const loginUser = async (credentials) => {
    const response = await api.post('/users/login', credentials);
    return response.data;
};

// --- NUEVAS FUNCIONES DE PLAYLIST ---
export const createPlaylist = async (playlistData) => {
    // Corregido: Ahora usa la instancia unificada de Axios
    const response = await api.post('/playlists', playlistData);
    return response.data;
};

export const addSongToPlaylist = async (playlistId, songId) => {
    const response = await api.post(`/playlists/${playlistId}/songs/${songId}`);
    return response.data;
};

export const deletePlaylist = async (id) => {
    const response = await api.delete(`/playlists/${id}`);
    return response.data;
};

// --- NUEVAS FUNCIONES DE STREAMING ---
export const notifyStream = async (streamData) => {
    const response = await api.post('/streaming', streamData);
    return response.data;
};

export const getCurrentStream = async () => {
    const response = await api.get('/streaming/current');
    return response.data;
};