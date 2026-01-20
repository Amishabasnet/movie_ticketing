import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';

const Register = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
    });

    const { name, email, password } = formData;
    const navigate = useNavigate();

    const onChange = (e) => {
        setFormData((prevState) => ({
            ...prevState,
            [e.target.name]: e.target.value,
        }));
    };

    const onSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post('http://localhost:5000/api/auth/register', formData);
            if (response.data) {
                // localStorage.setItem('user', JSON.stringify(response.data)); // No auto-login
                toast.success('Registration successful! Please login.');
                navigate('/login');
            }
        } catch (error) {
            console.error(error);
            const message = error.response?.data?.message || (error.message === 'Network Error' ? 'Server is unreachable. Please check if the backend is running.' : 'Registration failed');
            toast.error(message);
        }
    };

    return (
        <div className="flex-center h-screen">
            <div className="glass-card" style={{ width: '100%', maxWidth: '400px' }}>
                <h1 className="text-4xl font-bold text-center" style={{ marginBottom: '2rem', color: 'var(--primary)' }}>
                    Join Us
                </h1>
                <form onSubmit={onSubmit}>
                    <div className="form-group">
                        <label>Name</label>
                        <input
                            type="text"
                            name="name"
                            value={name}
                            placeholder="Enter your name"
                            onChange={onChange}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>Email</label>
                        <input
                            type="email"
                            name="email"
                            value={email}
                            placeholder="Enter your email"
                            onChange={onChange}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>Password</label>
                        <input
                            type="password"
                            name="password"
                            value={password}
                            placeholder="Enter password"
                            onChange={onChange}
                            required
                        />
                    </div>
                    <button type="submit" className="btn-primary">
                        Register
                    </button>
                </form>
                <div className="text-center mt-4">
                    <p style={{ color: '#aaa' }}>
                        Already have an account? <Link to="/login">Login</Link>
                    </p>
                    <Link to="/" style={{ display: 'block', marginTop: '1rem', color: 'var(--primary)', fontSize: '0.9rem' }}>
                        &larr; Back to Home
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Register;
