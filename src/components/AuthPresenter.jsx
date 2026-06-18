import React from 'react';

const AuthPresenter = ({ onRegister, onLogin }) => {
    return (
        // Fondo oscuro semitransparente que cubre todo
        <div style={{
            position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
            backgroundColor: 'rgba(0, 0, 0, 0.85)', display: 'flex',
            justifyContent: 'center', alignItems: 'center', zIndex: 1000,
            fontFamily: 'sans-serif'
        }}>
            {/* Tarjeta del Pop-up */}
            <div style={{
                background: '#121212', padding: '40px', borderRadius: '12px',
                color: 'white', width: '350px', boxShadow: '0 4px 20px rgba(0,0,0,0.5)',
                border: '1px solid #282828'
            }}>
                <h2 style={{ textAlign: 'center', marginBottom: '30px', color: '#1db954' }}>
                    🎵 Spotify Clone
                </h2>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
                    
                    {/* Formulario de Login */}
                    <form onSubmit={onLogin} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        <h4 style={{ margin: 0 }}>Iniciar Sesión</h4>
                        <input name="email" type="email" placeholder="Correo electrónico" required style={{ padding: '12px', borderRadius: '4px', border: 'none', background: '#242424', color: 'white' }}/>
                        <input name="password" type="password" placeholder="Contraseña" required style={{ padding: '12px', borderRadius: '4px', border: 'none', background: '#242424', color: 'white' }}/>
                        <button type="submit" style={{ background: '#1db954', color: 'black', padding: '12px', border: 'none', borderRadius: '20px', cursor: 'pointer', fontWeight: 'bold', fontSize: '14px' }}>
                            Entrar
                        </button>
                    </form>

                    <hr style={{ borderColor: '#282828', width: '100%' }} />

                    {/* Formulario de Registro */}
                    <form onSubmit={onRegister} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        <h4 style={{ margin: 0 }}>¿No tienes cuenta?</h4>
                        <input name="username" placeholder="Tu nombre" required style={{ padding: '12px', borderRadius: '4px', border: 'none', background: '#242424', color: 'white' }}/>
                        <input name="email" type="email" placeholder="Tu correo electrónico" required style={{ padding: '12px', borderRadius: '4px', border: 'none', background: '#242424', color: 'white' }}/>
                        <input name="password" type="password" placeholder="Crea una contraseña" required minLength="6" style={{ padding: '12px', borderRadius: '4px', border: 'none', background: '#242424', color: 'white' }}/>
                        <button type="submit" style={{ background: 'transparent', color: 'white', padding: '12px', border: '1px solid gray', borderRadius: '20px', cursor: 'pointer', fontWeight: 'bold', fontSize: '14px' }}>
                            Registrarse en Spotify
                        </button>
                    </form>

                </div>
            </div>
        </div>
    );
};

export default AuthPresenter;