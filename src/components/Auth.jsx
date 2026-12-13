
import { useState } from 'react';
import api from '../api';

function Auth({ onLogin, initialRegister = false }) {
    const [isRegister, setIsRegister] = useState(initialRegister);
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');
        setError('');

        try {
            if (isRegister) {
                await api.post('/auth/register', {
                    fullName,
                    email,
                    password
                });

                setMessage('Registration successful! Please log in.');
                setIsRegister(false);
                setPassword('');
            } else {
                const response = await api.post('/auth/login', {
                    email,
                    password
                });

                const data = response.data;

                localStorage.setItem('token', data.token);

                const user = {
                    id: data.userId,
                    fullName: data.fullName,
                    email: data.email
                };

                localStorage.setItem('user', JSON.stringify(user));
                onLogin(user);
            }
        } catch (err) {
            setError(
                err.response?.data?.message ||
                err.response?.data ||
                'Something went wrong. Please try again.'
            );
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card">

                <div className="auth-heading">
                    <div className="auth-icon">
                        🎟️
                    </div>

                    <h2>
                        {isRegister
                            ? 'Create Your Account'
                            : 'Welcome Back!'}
                    </h2>

                    <p>
                        {isRegister
                            ? '✨ Join Eventify and discover amazing experiences.'
                            : '💜 Login to continue your Eventify journey.'}
                    </p>
                </div>

                <form onSubmit={handleSubmit}>

                    {isRegister && (
                        <input
                            type="text"
                            placeholder="👤 Full Name"
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            required
                        />
                    )}

                    <input
                        type="email"
                        placeholder="📧 Email Address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <input
                        type="password"
                        placeholder="🔒 Password (minimum 8 characters)"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        minLength="8"
                        required
                    />

                    <button type="submit" className="auth-submit">
                        {isRegister
                            ? '🎉 Create Account'
                            : '💜 Login'}
                    </button>

                </form>

                {message && (
                    <p className="success-message">{message}</p>
                )}

                {error && (
                    <p className="error-message">{String(error)}</p>
                )}

                <div className="auth-switch">
                    <p>
                        {isRegister
                            ? 'Already have an account?'
                            : "Don't have an account?"}

                        <button
                            type="button"
                            className="text-button"
                            onClick={() => {
                                setIsRegister(!isRegister);
                                setMessage('');
                                setError('');
                            }}
                        >
                            {isRegister ? 'Login' : 'Sign Up'}
                        </button>
                    </p>
                </div>

            </div>
        </div>
    );
}

export default Auth;
