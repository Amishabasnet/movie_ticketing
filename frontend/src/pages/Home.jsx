import { Link } from 'react-router-dom';
import actionImg from '../assets/action.png';
import scifiImg from '../assets/scifi.png';
import dramaImg from '../assets/drama.png';
import fantasyImg from '../assets/fantasy.png';

const Home = () => {
    const movies = [
        { id: 1, title: "Cyber Rush", img: actionImg },
        { id: 2, title: "Star Voyage", img: scifiImg },
        { id: 3, title: "The Silent Echo", img: dramaImg },
        { id: 4, title: "Dragon Realm", img: fantasyImg }
    ];

    return (
        <div className="container h-screen flex-center" style={{ flexDirection: 'column' }}>
            <h1 className="text-4xl font-bold" style={{ color: 'var(--primary)', marginBottom: '1rem' }}>
                Booko
            </h1>
            <p style={{ fontSize: '1.2rem', marginBottom: '2rem', textAlign: 'center', opacity: 0.8 }}>
                Experience the magic of cinema with the ultimate booking platform.
            </p>

            <div style={{ display: 'flex', gap: '1rem' }}>
                <Link to="/login">
                    <button className="btn-primary" style={{ width: '150px' }}>
                        Login
                    </button>
                </Link>
                <Link to="/register">
                    <button className="btn-primary" style={{ width: '150px', background: 'transparent', border: '1px solid var(--primary)' }}>
                        Register
                    </button>
                </Link>
            </div>

            <div className="glass-card mt-4" style={{ marginTop: '4rem', width: '100%', maxWidth: '900px' }}>
                <h2 className="text-2xl font-bold" style={{ marginBottom: '1rem' }}>Trending Now</h2>
                <div style={{ display: 'flex', gap: '1rem', overflowX: 'auto', paddingBottom: '1rem' }}>
                    {movies.map((movie) => (
                        <div key={movie.id} style={{
                            minWidth: '200px',
                            height: '300px',
                            borderRadius: '8px',
                            flexShrink: 0,
                            backgroundImage: `url(${movie.img})`,
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            position: 'relative',
                            overflow: 'hidden',
                            cursor: 'pointer',
                            transition: 'transform 0.3s ease'
                        }} className="movie-card">
                            <div style={{
                                position: 'absolute',
                                bottom: 0,
                                left: 0,
                                right: 0,
                                padding: '1rem',
                                background: 'linear-gradient(transparent, black)',
                                opacity: 0,
                                transition: 'opacity 0.3s'
                            }} className="movie-info">
                                <h3 style={{ margin: 0, fontSize: '1.2rem' }}>{movie.title}</h3>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <style>{`
        .movie-card:hover { transform: scale(1.05); }
        .movie-card:hover .movie-info { opacity: 1; }
      `}</style>
        </div>
    );
};

export default Home;
