import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';

const Login = () => {
    const [formData, setFormData] = useState({
        email: '',
        password: '',
    });

    const { email, password } = formData;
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
            const response = await axios.post('http://localhost:5000/api/auth/login', formData);
            if (response.data) {
                localStorage.setItem('user', JSON.stringify(response.data));
                toast.success('Login successful!');
                navigate('/dashboard');
            }
        } catch (error) {
            console.error(error);
            toast.error(error.response?.data?.message || 'Login failed');
        }
    };

    return (
        <div className="flex-center h-screen">
            <div className="glass-card" style={{ width: '100%', maxWidth: '400px' }}>
                <h1 className="text-4xl font-bold text-center" style={{ marginBottom: '2rem', color: 'var(--primary)' }}>
                    Welcome Back
                </h1>
                <form onSubmit={onSubmit}>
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
                        Login
                    </button>
                </form>
                <div className="text-center mt-4">
                    <p style={{ color: '#aaa' }}>
                        New here? <Link to="/register">Register</Link>
                    </p>
                    <Link to="/" style={{ display: 'block', marginTop: '1rem', color: 'var(--primary)', fontSize: '0.9rem' }}>
                        &larr; Back to Home
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Login;
