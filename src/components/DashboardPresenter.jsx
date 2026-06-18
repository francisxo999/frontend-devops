import React, { useState } from 'react';

const inputStyle = {
    padding: '12px',
    borderRadius: '4px',
    border: '1px solid transparent',
    background: '#333333',
    color: 'white',
    fontSize: '14px',
    outline: 'none',
    fontFamily: 'sans-serif'
};

const DashboardPresenter = ({ 
    data, 
    loading, 
    error, 
    currentUser, 
    globalNowPlaying,
    onSaveSong, 
    currentSongUrl, 
    onPlaySong, 
    onDeleteSong, 
    onEditClick, 
    songToEdit, 
    onCancelEdit, 
    onAddSongToPlaylist, 
    onCreatePlaylist,
    onDeletePlaylist 
}) => {
    const [demoAdmin, setDemoAdmin] = useState(false);
    
    // NUEVO ESTADO: Para saber qué playlist estamos viendo
    const [selectedPlaylistId, setSelectedPlaylistId] = useState(null);

    if (loading) return <h2 style={{ color: 'white', textAlign: 'center', marginTop: '50px' }}>Cargando tu biblioteca... 🎧</h2>;
    if (error) return <h2 style={{ color: '#ff4d4d', textAlign: 'center', marginTop: '50px' }}>Error de conexión con el servidor.</h2>;

    const isAdmin = demoAdmin || currentUser?.username === 'admin'; 

    const currentSongInfo = data?.catalog?.find(song => song.audioUrl === currentSongUrl);

    // NUEVA LÓGICA DE FILTRADO: Buscamos la playlist seleccionada
    const currentPlaylist = data?.playlists?.find(pl => pl.id === selectedPlaylistId);

    // Si hay una playlist seleccionada, filtramos el catálogo. Si no, mostramos todo.
    // Nota: Asumimos que tu backend guarda las canciones de la playlist en un arreglo llamado "canciones" o "songs"
    const displayedSongs = currentPlaylist 
        ? data?.catalog?.filter(song => {
            const plSongs = currentPlaylist.canciones || currentPlaylist.songs || [];
            // Compara si el ID de la canción está en el arreglo de la playlist
            return plSongs.some(c => c === song.id || c.id === song.id || c.cancionId === song.id);
        })
        : data?.catalog;

    return (
        <div style={{ display: 'flex', height: 'calc(100vh - 60px)', color: '#b3b3b3', fontFamily: 'sans-serif' }}>
            
            <div style={{ width: '240px', backgroundColor: '#000000', padding: '24px 12px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <h2 style={{ color: 'white', paddingLeft: '12px', margin: 0, fontSize: '24px' }}>
                    <span style={{ color: '#1db954', marginRight: '8px' }}>🎵</span> Spotify
                </h2>

                <div style={{ padding: '0 12px' }}>
                    <button 
                        onClick={() => setDemoAdmin(!demoAdmin)}
                        style={{ width: '100%', background: demoAdmin ? '#1db954' : '#333333', color: demoAdmin ? 'black' : 'white', border: 'none', padding: '8px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold', fontSize: '12px', transition: 'background 0.3s' }}
                    >
                        {demoAdmin ? '👑 Vista Admin Activa' : '👤 Vista Usuario Normal'}
                    </button>
                </div>

                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '15px', fontSize: '14px', fontWeight: 'bold' }}>
                    {/* Al hacer clic en Inicio, reseteamos la vista para mostrar todas las canciones */}
                    <li 
                        onClick={() => setSelectedPlaylistId(null)} 
                        style={{ color: !selectedPlaylistId ? 'white' : '#b3b3b3', padding: '0 12px', cursor: 'pointer', transition: 'color 0.2s' }}
                    >
                        🏠 Inicio
                    </li>
                    <li style={{ padding: '0 12px', cursor: 'pointer' }}>🔍 Buscar</li>
                    <li style={{ padding: '0 12px', cursor: 'pointer' }}>📚 Tu Biblioteca</li>
                </ul>

                <div style={{ marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <span style={{ color: '#b3b3b3', fontSize: '12px', fontWeight: 'bold', padding: '0 12px', letterSpacing: '1px' }}>
                        TUS PLAYLISTS
                    </span>
                    
                    <form 
                        onSubmit={(e) => {
                            e.preventDefault();
                            if (e.target.nombre.value) {
                                onCreatePlaylist({ nombre: e.target.nombre.value, descripcion: "Playlist de usuario" });
                                e.target.reset(); 
                            }
                        }} 
                        style={{ display: 'flex', padding: '0 12px', gap: '8px' }}
                    >
                        <input name="nombre" placeholder="Nueva playlist..." style={{ flex: 1, padding: '6px 10px', borderRadius: '4px', border: 'none', background: '#282828', color: 'white', fontSize: '13px', outline: 'none' }} required />
                        <button type="submit" style={{ background: '#1db954', border: 'none', color: 'black', padding: '0 12px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold', fontSize: '16px' }}>+</button>
                    </form>

                    <ul style={{ listStyle: 'none', padding: '0 12px', margin: '10px 0 0 0', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '14px', overflowY: 'auto', maxHeight: '300px' }}>
                        {data?.playlists?.length === 0 ? (
                            <li style={{ color: '#535353', fontSize: '12px', fontStyle: 'italic' }}>Sin playlists creadas</li>
                        ) : (
                            data?.playlists?.map(pl => (
                                <li 
                                    key={pl.id} 
                                    onClick={() => setSelectedPlaylistId(pl.id)} // Seleccionamos la playlist al hacer clic
                                    style={{ 
                                        display: 'flex', justifyContent: 'space-between', alignItems: 'center', 
                                        color: selectedPlaylistId === pl.id ? 'white' : '#b3b3b3', 
                                        background: selectedPlaylistId === pl.id ? '#282828' : 'transparent', // Resaltamos la seleccionada
                                        padding: '6px', borderRadius: '4px', cursor: 'pointer', transition: 'all 0.2s' 
                                    }}
                                >
                                    <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', flex: 1 }}>🎵 {pl.nombre}</span>
                                    <button 
                                        onClick={(e) => { 
                                            e.stopPropagation(); 
                                            onDeletePlaylist(pl.id); 
                                            if (selectedPlaylistId === pl.id) setSelectedPlaylistId(null); // Si borramos la actual, volvemos a inicio
                                        }} 
                                        style={{ background: 'transparent', color: '#ff4444', border: 'none', cursor: 'pointer', fontSize: '12px' }}
                                    >
                                        🗑️
                                    </button>
                                </li>
                            ))
                        )}
                    </ul>
                </div>
            </div>

            <div style={{ flex: 1, padding: '30px 40px', overflowY: 'auto', background: 'linear-gradient(180deg, #2a2a2a 0%, #121212 100%)', paddingBottom: '120px' }}>
                <h1 style={{ color: 'white', fontSize: '32px', marginTop: 0, marginBottom: '30px' }}>¡Hola de nuevo!</h1>

                <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap' }}>
                    <div style={{ flex: '2', minWidth: '450px' }}>
                        
                        {/* ENCABEZADO DINÁMICO: Cambia según si estamos en Inicio o en una Playlist */}
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #282828', paddingBottom: '10px', marginBottom: '20px' }}>
                            <h2 style={{ color: 'white', margin: 0, fontSize: '20px' }}>
                                {currentPlaylist ? `🎵 Playlist: ${currentPlaylist.nombre}` : `Catálogo Disponible (${data?.catalog?.length || 0})`}
                            </h2>
                            {currentPlaylist && (
                                <button 
                                    onClick={() => setSelectedPlaylistId(null)} 
                                    style={{ background: 'transparent', border: '1px solid #b3b3b3', color: 'white', padding: '6px 12px', borderRadius: '20px', cursor: 'pointer', fontSize: '12px', fontWeight: 'bold', transition: 'background 0.2s' }}
                                    onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#333'}
                                    onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                                >
                                    ⬅ Volver al catálogo
                                </button>
                            )}
                        </div>
                        
                        {/* MOSTRAMOS EL ARRAY FILTRADO EN VEZ DE TODO EL CATÁLOGO */}
                        {displayedSongs?.length === 0 ? (
                            <p style={{ marginTop: '20px', color: '#b3b3b3' }}>
                                {currentPlaylist ? "Esta playlist está vacía. Añade canciones desde el catálogo." : "No hay canciones en el catálogo. ¡Añade una!"}
                            </p>
                        ) : (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                {displayedSongs?.map((song, index) => (
                                    <div key={index} 
                                         style={{ display: 'flex', alignItems: 'center', padding: '10px 15px', borderRadius: '5px', transition: 'background 0.2s', cursor: 'pointer', background: currentSongUrl === song.audioUrl ? '#2a2a2a' : 'transparent' }}
                                         onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#2a2a2a'}
                                         onMouseOut={(e) => e.currentTarget.style.backgroundColor = currentSongUrl === song.audioUrl ? '#2a2a2a' : 'transparent'}
                                         onClick={() => onPlaySong(song)}> 
                                        
                                        <div style={{ width: '40px', height: '40px', backgroundColor: '#282828', display: 'flex', justifyContent: 'center', alignItems: 'center', borderRadius: '4px', marginRight: '15px', color: '#1db954' }}>
                                            {currentSongUrl === song.audioUrl ? '🔊' : '▶'}
                                        </div>
                                        <div style={{ flex: 1 }}>
                                            <h4 style={{ color: currentSongUrl === song.audioUrl ? '#1db954' : 'white', margin: '0 0 4px 0', fontSize: '16px', fontWeight: 'normal' }}>{song.titulo}</h4>
                                            <span style={{ fontSize: '14px' }}>{song.artista}</span>
                                        </div>
                                        <div style={{ flex: 1, fontSize: '14px' }}>{song.album}</div>
                                        <div style={{ flex: 1, fontSize: '14px' }}>{song.genero}</div>
                                        
                                        <select 
                                            onChange={(e) => { if(e.target.value) { onAddSongToPlaylist(e.target.value, song.id); e.target.value = ""; } }}
                                            onClick={(e) => e.stopPropagation()}
                                            style={{ background: '#282828', color: 'white', border: '1px solid #333', padding: '5px', borderRadius: '4px', cursor: 'pointer', marginRight: '10px' }}
                                        >
                                            <option value="">➕ Añadir a...</option>
                                            {data?.playlists?.map(pl => <option key={pl.id} value={pl.id}>{pl.nombre}</option>)}
                                        </select>

                                        {isAdmin && (
                                            <>
                                                <button onClick={(e) => { e.stopPropagation(); onEditClick(song); }} style={{ background: 'transparent', border: 'none', cursor: 'pointer', fontSize: '18px', padding: '5px' }}>✏️</button>
                                                <button onClick={(e) => { e.stopPropagation(); onDeleteSong(song.id); }} style={{ background: 'transparent', border: 'none', cursor: 'pointer', fontSize: '18px', padding: '5px' }}>🗑️</button>
                                            </>
                                        )}
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {isAdmin && (
                        <div style={{ flex: '1', minWidth: '300px', backgroundColor: '#181818', padding: '25px', borderRadius: '8px', height: 'fit-content' }}>
                            <form onSubmit={onSaveSong} key={songToEdit ? songToEdit.id : 'new-song'} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                                <h3 style={{ color: 'white', marginTop: 0 }}>{songToEdit ? '✏️ Editar Canción' : '🎵 Añadir Nueva Canción'}</h3>
                                <input style={inputStyle} type="text" name="titulo" placeholder="Título" defaultValue={songToEdit ? songToEdit.titulo : ''} required />
                                <input style={inputStyle} type="text" name="artista" placeholder="Artista" defaultValue={songToEdit ? songToEdit.artista : ''} required />
                                <input style={inputStyle} type="text" name="album" placeholder="Álbum" defaultValue={songToEdit ? songToEdit.album : ''} />
                                <input style={inputStyle} type="text" name="genero" placeholder="Género" defaultValue={songToEdit ? songToEdit.genero : ''} />
                                <input style={inputStyle} type="url" name="audioUrl" placeholder="URL del Audio" defaultValue={songToEdit ? songToEdit.audioUrl : ''} required />
                                <button type="submit" style={{ padding: '12px', borderRadius: '20px', border: 'none', background: '#1db954', color: 'black', fontWeight: 'bold', cursor: 'pointer', marginTop: '10px' }}>
                                    {songToEdit ? 'Guardar Cambios' : 'Añadir Canción'}
                                </button>
                                {songToEdit && <button type="button" onClick={onCancelEdit} style={{ padding: '12px', borderRadius: '20px', border: '1px solid #b3b3b3', background: 'transparent', color: 'white', fontWeight: 'bold', cursor: 'pointer' }}>Cancelar</button>}
                            </form>
                        </div>
                    )}
                </div>
            </div>
            
            <div style={{ position: 'fixed', bottom: 0, left: 0, width: '100%', height: '90px', backgroundColor: '#181818', borderTop: '1px solid #282828', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 20px', boxSizing: 'border-box', zIndex: 10 }}>
                <div style={{ width: '30%', minWidth: '180px', display: 'flex', alignItems: 'center', gap: '15px' }}>
                    {currentSongInfo ? (
                        <>
                            <div style={{ width: '56px', height: '56px', backgroundColor: '#282828', borderRadius: '4px', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '24px', boxShadow: '0 4px 6px rgba(0,0,0,0.3)' }}>💿</div>
                            <div style={{ overflow: 'hidden' }}>
                                <div style={{ color: 'white', fontSize: '14px', fontWeight: 'bold', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{currentSongInfo.titulo}</div>
                                <div style={{ color: '#b3b3b3', fontSize: '12px', marginTop: '4px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{currentSongInfo.artista}</div>
                            </div>
                            <button style={{ background: 'transparent', border: 'none', color: '#1db954', cursor: 'pointer', fontSize: '16px', padding: '0 10px' }}>💚</button>
                        </>
                    ) : (
                        <span style={{ color: '#b3b3b3', fontSize: '14px' }}>Ninguna canción seleccionada</span>
                    )}
                </div>

                <div style={{ width: '40%', display: 'flex', justifyContent: 'center' }}>
                    {currentSongUrl ? <audio controls autoPlay src={currentSongUrl} style={{ width: '100%', maxWidth: '600px', height: '40px', outline: 'none' }} /> : null}
                </div>

                <div style={{ width: '30%', display: 'flex', justifyContent: 'flex-end', gap: '15px', color: '#b3b3b3', fontSize: '18px', paddingRight: '20px' }}>
                    <span style={{ cursor: 'pointer' }}>🎤</span>
                    <span style={{ cursor: 'pointer' }}>📝</span>
                    <span style={{ cursor: 'pointer' }}>💻</span>
                    <span style={{ cursor: 'pointer' }}>🔊</span>
                </div>
            </div>
        </div>
    );
};

export default DashboardPresenter;