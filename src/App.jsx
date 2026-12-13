
import { useCallback, useEffect, useState } from 'react';
import api from './api';
import Auth from './components/Auth';
import EventList from './components/EventList';
import MyBookings from './components/MyBookings';
import AdminPanel from './components/AdminPanel';
import './App.css';

function App() {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [page, setPage] = useState('home');

    const [user, setUser] = useState(() => {
        const savedUser = localStorage.getItem('user');
        return savedUser ? JSON.parse(savedUser) : null;
    });

    const fetchEvents = useCallback(async () => {
        try {
            const response = await api.get('/events');
            setEvents(response.data);
            setError('');
        } catch (err) {
            console.error('Error fetching events:', err);
            setError('Unable to load events. Please check your backend.');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        const timer = setTimeout(() => {
            fetchEvents();
        }, 0);

        return () => clearTimeout(timer);
    }, [fetchEvents]);

    const handleLogin = (loggedInUser) => {
        setUser(loggedInUser);
        setPage('home');
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setUser(null);
        setPage('home');
    };

    const bookEvent = async (event) => {
        if (!user) {
            alert('Please log in before booking tickets.');
            setPage('login');
            return;
        }

        const ticketCount = Number(
            window.prompt('How many tickets would you like to book?', '1')
        );

        if (!Number.isInteger(ticketCount) || ticketCount < 1) {
            return;
        }

        try {
            const response = await api.post('/bookings', {
                eventId: event.id,
                ticketCount
            });

            alert(
                `Booking successful! Booking ID: ${response.data.bookingId}`
            );

            await fetchEvents();
        } catch (err) {
            console.error('Booking error:', err);
            alert(
                err.response?.data?.message ||
                'Booking failed. Please check available seats.'
            );
        }
    };

    return (
        <div className="app">
            <nav className="navbar">
                <div className="logo" onClick={() => setPage('home')}>
                    Eventify
                </div>

                <div className="nav-links">
                    <button onClick={() => setPage('home')}>Home</button>
                    <button onClick={() => setPage('events')}>Events</button>

                    {user && (
                        <button onClick={() => setPage('bookings')}>
                            My Bookings
                        </button>
                    )}

                    {user && (
                        <button onClick={() => setPage('admin')}>
                            Admin
                        </button>
                    )}

                    {!user ? (
                        <>
                            <button onClick={() => setPage('login')}>
                                Login
                            </button>
                            <button
                                className="signup-button"
                                onClick={() => setPage('register')}
                            >
                                Sign Up
                            </button>
                        </>
                    ) : (
                        <>
                            <span>Hi, {user.fullName}</span>
                            <button onClick={handleLogout}>Logout</button>
                        </>
                    )}
                </div>
            </nav>

            {page === 'home' && (
                <>

				<section className="hero">
				    <div className="hero-content">
				        <span className="hero-tag">
				            🎉 YOUR NEXT EXPERIENCE STARTS HERE
				        </span>

				        <h1>
				            Discover Events.
				            <br />
				            Create Memories. 💜
				        </h1>

				        <p>
				            🎵 Music concerts | 😂 Comedy shows | ⚽ Sports
				            <br />
				            Find exciting events, book your tickets and
				            make every moment unforgettable!
				        </p>

				        <div className="hero-buttons">
				            <button onClick={() => setPage('events')}>
				                🎟️ Explore Events
				            </button>

				            <button
				                className="hero-secondary"
				                onClick={() => setPage(user ? 'bookings' : 'register')}
				            >
				                💜 {user ? 'My Bookings' : 'Join Eventify'}
				            </button>
				        </div>

				        <div className="hero-highlights">
				            <span>✨ Easy Booking</span>
				            <span>🎫 Instant Confirmation</span>
				            <span>💜 Amazing Experiences</span>
				        </div>
				    </div>
				</section>


                    <EventList
                        events={events.slice(0, 3)}
                        loading={loading}
                        error={error}
                        onBook={bookEvent}
                    />
                </>
            )}

            {page === 'events' && (
                <EventList
                    events={events}
                    loading={loading}
                    error={error}
                    onBook={bookEvent}
                />
            )}

            {(page === 'login' || page === 'register') && (
                <Auth
                    key={page}
                    onLogin={handleLogin}
                    initialRegister={page === 'register'}
                />
            )}

            {page === 'bookings' && user && <MyBookings />}

            {page === 'admin' && user && (
                <AdminPanel onEventCreated={fetchEvents} />
            )}

            <footer className="footer">
                <p>© 2026 Eventify. All rights reserved.</p>
                <p>Discover • Book • Experience</p>
            </footer>
        </div>
    );
}

export default App;
