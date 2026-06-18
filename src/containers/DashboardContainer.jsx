import React, { useState, useEffect } from 'react';
import { getDashboardData, addSong, updateSong, registerUser, loginUser, deleteSong, createPlaylist, addSongToPlaylist, deletePlaylist } from '../services/api';
import DashboardPresenter from '../components/DashboardPresenter';
import AuthPresenter from '../components/AuthPresenter';

const DashboardContainer = () => {
    const [dashboardData, setDashboardData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);
    const [currentUser, setCurrentUser] = useState(null);
    const [currentSongUrl, setCurrentSongUrl] = useState(null);
    const [songToEdit, setSongToEdit] = useState(null);
    const [globalNowPlaying, setGlobalNowPlaying] = useState("Servicio deshabilitado");
    
    const loadData = () => {
        getDashboardData()
            .then(data => {
                setDashboardData(data);
                setLoading(false);
            })
            .catch((err) => {
                console.error("Error al cargar el dashboard:", err);
                setError(true);
                setLoading(false);
            });
    };

    useEffect(() => {
        loadData();
    }, []);

    const handleDeletePlaylist = (id) => {
        if (window.confirm("¿Estás seguro de que quieres borrar esta playlist?")) {
            deletePlaylist(id).then(() => {
                loadData();
            }).catch(() => alert("Error al eliminar la playlist"));
        }
    };

    const handleSaveSong = (e) => {
        e.preventDefault(); 
        const formData = new FormData(e.target);
        const songData = {
            titulo: formData.get('titulo'),
            artista: formData.get('artista'),
            album: formData.get('album'),
            genero: formData.get('genero'),
            audioUrl: formData.get('audioUrl')
        };

        if (songToEdit) {
            updateSong(songToEdit.id, songData).then(() => {
                e.target.reset(); 
                setSongToEdit(null);
                loadData(); 
            }).catch(() => alert("Error al actualizar"));
        } else {
            addSong(songData).then(() => {
                e.target.reset(); 
                loadData(); 
            }).catch(() => alert("Error al guardar"));
        }
    };

    const handleEditClick = (song) => setSongToEdit(song);
    const handleCancelEdit = () => setSongToEdit(null);

    const handleDeleteSong = (id) => {
        if (window.confirm("¿Estás seguro de que quieres borrar esta canción?")) {
            deleteSong(id).then(() => {
                loadData();
                if (currentSongUrl) setCurrentSongUrl(null); 
            });
        }
    };

    const handlePlaySong = (song) => {
        setCurrentSongUrl(song.audioUrl);
    };

    const handleRegister = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const newUser = { username: formData.get('username'), email: formData.get('email'), password: formData.get('password') };
        registerUser(newUser).then(() => {
            setCurrentUser({ username: newUser.username, email: newUser.email });
            loadData();
        }).catch(() => alert("Error al registrar"));
    };

    const handleLogin = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        loginUser({ email: formData.get('email'), password: formData.get('password') }).then(user => {
            if (user && user.username) setCurrentUser(user);
            else alert("Credenciales incorrectas");
        }).catch(() => alert("Error conectando al servidor"));
    };

    const handleLogout = () => {
        setCurrentUser(null);
        setCurrentSongUrl(null); 
    };

    const handleCreatePlaylist = (data) => {
        createPlaylist(data)
            .then(() => loadData())
            .catch(() => alert("Error al crear la playlist. Revisa los logs del Backend."));
    };
    
    const handleAddSongToPlaylist = (plId, sId) => {
        // CORREGIDO: plId como Number (Long en Java) y sId como String (String en Java)
        addSongToPlaylist(Number(plId), String(sId))
            .then(() => { 
                alert("¡Añadida con éxito!"); 
                loadData(); 
            })
            .catch(() => alert("Error al añadir la canción a la playlist"));
    };

    return (
        <div style={{ backgroundColor: '#121212', minHeight: '100vh', position: 'relative', margin: 0, padding: 0, overflow: 'hidden' }}>
            {!currentUser && <AuthPresenter onRegister={handleRegister} onLogin={handleLogin} />}

            {currentUser && (
                <div style={{ background: '#000000', height: '60px', padding: '0 30px', display: 'flex', justifyContent: 'flex-end', alignItems: 'center', color: 'white' }}>
                    <div style={{ background: '#282828', padding: '6px 12px', borderRadius: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <span style={{ fontWeight: 'bold', fontSize: '14px' }}>👤 {currentUser.username}</span>
                        <button onClick={handleLogout} style={{ background: 'transparent', color: '#b3b3b3', border: 'none', cursor: 'pointer', fontSize: '12px', fontWeight: 'bold' }}>
                            SALIR
                        </button>
                    </div>
                </div>
            )}
            
            {currentUser && (
                <DashboardPresenter 
                    data={dashboardData} 
                    loading={loading} 
                    error={error} 
                    currentUser={currentUser}
                    onSaveSong={handleSaveSong}
                    currentSongUrl={currentSongUrl} 
                    onPlaySong={handlePlaySong} 
                    globalNowPlaying={globalNowPlaying} 
                    onDeleteSong={handleDeleteSong}
                    onEditClick={handleEditClick}
                    songToEdit={songToEdit}  
                    onCancelEdit={handleCancelEdit} 
                    onAddSongToPlaylist={handleAddSongToPlaylist}
                    onCreatePlaylist={handleCreatePlaylist}
                    onDeletePlaylist={handleDeletePlaylist}
                />
            )}
        </div>
    );
};

export default DashboardContainer;