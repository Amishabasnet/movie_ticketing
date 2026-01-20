import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LayoutDashboard, Film, Ticket, Heart, Star, LogOut, User } from 'lucide-react';
import toast from 'react-hot-toast';

const Dashboard = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [activeTab, setActiveTab] = useState('dashboard');

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (!storedUser) {
            navigate('/login');
        } else {
            setUser(JSON.parse(storedUser));
        }
    }, [navigate]);

    const onLogout = () => {
        localStorage.removeItem('user');
        navigate('/login');
    };

    if (!user) return null;

    return (
        <div className="container">
            {/* Top Navbar for Mobile / Brand */}
            <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '80px', borderBottom: '1px solid #333' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Film color="var(--primary)" size={32} />
                    <h1 style={{ color: 'white', margin: 0, fontSize: '1.5rem', fontWeight: 'bold' }}>Movie<span style={{ color: 'var(--primary)' }}>Tix</span></h1>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: '#222', padding: '0.5rem 1rem', borderRadius: '30px' }}>
                        <User size={18} />
                        <span style={{ fontSize: '0.9rem' }}>{user.name}</span>
                    </div>
                </div>
            </nav>

            <div className="dashboard-grid">
                {/* Sidebar */}
                <aside className="sidebar">
                    <div style={{ position: 'sticky', top: '2rem' }}>
                        <p style={{ color: '#666', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '1rem' }}>Menu</p>
                        <div
                            className={`nav-link ${activeTab === 'dashboard' ? 'active' : ''}`}
                            onClick={() => setActiveTab('dashboard')}
                            style={{ cursor: 'pointer' }}
                        >
                            <LayoutDashboard size={20} />
                            <span>Dashboard</span>
                        </div>
                        <div className="nav-link" style={{ cursor: 'pointer' }}>
                            <Ticket size={20} />
                            <span>My Tickets</span>
                        </div>
                        <div className="nav-link" style={{ cursor: 'pointer' }} onClick={() => {
                            document.getElementById('recommended-section').scrollIntoView({ behavior: 'smooth' });
                        }}>
                            <Film size={20} />
                            <span>Book Tickets</span>
                        </div>
                        <div className="nav-link" style={{ cursor: 'pointer' }}>
                            <Heart size={20} />
                            <span>Watchlist</span>
                        </div>

                        <div style={{ marginTop: '2rem', borderTop: '1px solid #333', paddingTop: '1rem' }}>
                            <button onClick={onLogout} className="nav-link" style={{ width: '100%', background: 'transparent', border: 'none', cursor: 'pointer', fontSize: '1rem' }}>
                                <LogOut size={20} />
                                <span>Logout</span>
                            </button>
                        </div>
                    </div>
                </aside>

                {/* Main Content */}
                <main className="main-content">
                    {/* Welcome Banner */}
                    <header style={{ marginBottom: '3rem' }}>
                        <h2 className="text-4xl" style={{ margin: 0 }}>Welcome back, {user.name.split(' ')[0]} 👋</h2>
                        <p style={{ color: '#888', marginTop: '0.5rem' }}>Here's what's happening with your curations today.</p>
                    </header>

                    {/* Stats Row */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
                        <div className="stat-card">
                            <div className="stat-icon">
                                <Ticket size={24} />
                            </div>
                            <div>
                                <p style={{ color: '#888', fontSize: '0.9rem', margin: 0 }}>Total Bookings</p>
                                <h3 className="text-2xl font-bold" style={{ margin: 0 }}>12</h3>
                            </div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-icon" style={{ background: 'rgba(59, 130, 246, 0.1)', color: '#3b82f6' }}>
                                <Heart size={24} />
                            </div>
                            <div>
                                <p style={{ color: '#888', fontSize: '0.9rem', margin: 0 }}>Watchlist</p>
                                <h3 className="text-2xl font-bold" style={{ margin: 0 }}>5</h3>
                            </div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-icon" style={{ background: 'rgba(16, 185, 129, 0.1)', color: '#10b981' }}>
                                <Star size={24} />
                            </div>
                            <div>
                                <p style={{ color: '#888', fontSize: '0.9rem', margin: 0 }}>Loyalty Points</p>
                                <h3 className="text-2xl font-bold" style={{ margin: 0 }}>2,450</h3>
                            </div>
                        </div>
                    </div>

                    {/* Recommended Section */}
                    <section id="recommended-section">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                            <h3 className="text-2xl font-bold" style={{ margin: 0 }}>Recommended for You</h3>
                            <a href="#" style={{ fontSize: '0.9rem' }}>View All</a>
                        </div>

                        <div className="movie-grid">
                            {['action', 'scifi', 'drama', 'fantasy'].map((type, i) => (
                                <div key={i} style={{
                                    height: '320px',
                                    borderRadius: '12px',
                                    backgroundImage: `url(/src/assets/${type}.png)`,
                                    backgroundSize: 'cover',
                                    backgroundPosition: 'center',
                                    position: 'relative',
                                    overflow: 'hidden',
                                    boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
                                    cursor: 'pointer',
                                    transition: 'transform 0.3s'
                                }} className="movie-card-dash">
                                    <div style={{
                                        position: 'absolute',
                                        inset: 0,
                                        background: 'linear-gradient(to top, rgba(0,0,0,0.9), transparent)',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        justifyContent: 'flex-end',
                                        padding: '1.5rem'
                                    }}>
                                        <h4 style={{ margin: 0, fontSize: '1.2rem' }}>{['Cyber Rush', 'Star Voyage', 'The Silent Echo', 'Dragon Realm'][i]}</h4>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.5rem', marginBottom: '1rem' }}>
                                            <Star size={14} fill="var(--primary)" color="var(--primary)" />
                                            <span style={{ fontSize: '0.8rem', color: '#ccc' }}>{(4.5 + i * 0.1).toFixed(1)}</span>
                                            <span style={{ fontSize: '0.8rem', color: '#666' }}>•</span>
                                            <span style={{ fontSize: '0.8rem', color: '#ccc' }}>Action/Sci-Fi</span>
                                        </div>
                                        <button className="btn-primary" style={{ padding: '0.5rem', fontSize: '0.9rem' }} onClick={(e) => {
                                            e.stopPropagation();
                                            toast.success(`Ticket booked for ${['Cyber Rush', 'Star Voyage', 'The Silent Echo', 'Dragon Realm'][i]}!`);
                                        }}>
                                            Book Ticket
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                </main>

                <style>{`
            .movie-card-dash:hover { transform: translateY(-5px); }
        `}</style>
            </div>
        </div>
    );
};

export default Dashboard;
