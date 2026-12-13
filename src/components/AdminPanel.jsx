
import { useState } from 'react';
import api from '../api';

function AdminPanel({ onEventCreated }) {
    const [form, setForm] = useState({
        eventCode: '',
        eventName: '',
        description: '',
        venue: '',
        eventDateTime: '',
        ticketPrice: '',
        totalSeats: ''
    });

    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setForm((previousForm) => ({
            ...previousForm,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setMessage('');
        setError('');
        setLoading(true);

        try {
            const eventData = {
                ...form,
                ticketPrice: Number(form.ticketPrice),
                totalSeats: Number(form.totalSeats)
            };

            const response = await api.post('/events', eventData);

            setMessage('🎉 Event created successfully!');

            setForm({
                eventCode: '',
                eventName: '',
                description: '',
                venue: '',
                eventDateTime: '',
                ticketPrice: '',
                totalSeats: ''
            });

            if (onEventCreated) {
                await onEventCreated();
            }

            console.log('Event created:', response.data);

        } catch (err) {
            console.error('Event creation failed:', err.response?.data || err);

            setError(
                err.response?.data?.message ||
                (typeof err.response?.data === 'string'
                    ? err.response.data
                    : 'Unable to create event. Please check your admin access and event details.')
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="admin-section">
            <div className="admin-card">

                <h2>🎉 Event Management</h2>
                <p>Create and manage your upcoming events.</p>

                {message && (
                    <p className="success-message">{message}</p>
                )}

                {error && (
                    <p className="error-message">{error}</p>
                )}

                <form onSubmit={handleSubmit}>

                    <input
                        type="text"
                        name="eventCode"
                        placeholder="Event Code"
                        value={form.eventCode}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="text"
                        name="eventName"
                        placeholder="Event Name"
                        value={form.eventName}
                        onChange={handleChange}
                        required
                    />

                    <textarea
                        name="description"
                        placeholder="Event Description"
                        value={form.description}
                        onChange={handleChange}
                    />

                    <input
                        type="text"
                        name="venue"
                        placeholder="Venue"
                        value={form.venue}
                        onChange={handleChange}
                        required
                    />

                    <label>📅 Event Date and Time</label>

                    <input
                        type="datetime-local"
                        name="eventDateTime"
                        value={form.eventDateTime}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="number"
                        name="ticketPrice"
                        placeholder="Ticket Price (₹)"
                        min="0.01"
                        step="0.01"
                        value={form.ticketPrice}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="number"
                        name="totalSeats"
                        placeholder="Total Seats"
                        min="1"
                        step="1"
                        value={form.totalSeats}
                        onChange={handleChange}
                        required
                    />

                    <button type="submit" disabled={loading}>
                        {loading ? '⏳ Creating Event...' : '🎟️ Create Event'}
                    </button>

                </form>
            </div>
        </section>
    );
}

export default AdminPanel;
