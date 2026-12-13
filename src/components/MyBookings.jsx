
import { useCallback, useEffect, useState } from 'react';
import api from '../api';

function MyBookings() {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const loadBookings = useCallback(async () => {
        try {
            const response = await api.get('/bookings/my-bookings');
            setBookings(response.data);
            setError('');
        } catch (err) {
            console.error('Error loading bookings:', err);
            setError('Unable to load your bookings.');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        let ignore = false;

        const fetchBookings = async () => {
            try {
                const response = await api.get('/bookings/my-bookings');

                if (!ignore) {
                    setBookings(response.data);
                    setError('');
                }
            } catch (err) {
                console.error('Error loading bookings:', err);

                if (!ignore) {
                    setError('Unable to load your bookings.');
                }
            } finally {
                if (!ignore) {
                    setLoading(false);
                }
            }
        };

        fetchBookings();

        return () => {
            ignore = true;
        };
    }, []);

    const cancelBooking = async (bookingId) => {
        const confirmCancel = window.confirm(
            'Are you sure you want to cancel this booking?'
        );

        if (!confirmCancel) return;

        try {
            await api.patch(`/bookings/${bookingId}/cancel`);
            alert('Booking cancelled successfully!');
            await loadBookings();
        } catch (err) {
            console.error('Cancellation error:', err);
            alert(
                err.response?.data?.message ||
                'Unable to cancel this booking.'
            );
        }
    };

    if (loading) {
        return <p className="loading-message">Loading your bookings...</p>;
    }

    if (error) {
        return <p className="error-message">{error}</p>;
    }

    return (
        <section className="bookings-section">
            <h2>My Bookings</h2>
            <p className="section-subtitle">
                Manage your event tickets here.
            </p>

            {bookings.length === 0 ? (
                <p className="empty-message">
                    You have not booked any events yet.
                </p>
            ) : (
                <div className="booking-list">
                    {bookings.map((booking) => (
                        <div className="booking-card" key={booking.bookingId}>
                            <h3>{booking.eventName}</h3>

                            <p>Booking ID: {booking.bookingId}</p>
                            <p>Tickets: {booking.ticketCount}</p>
                            <p>Total Price: ₹{booking.totalPrice}</p>

                            <p>
                                Booking Date:{' '}
                                {new Date(booking.bookingTime).toLocaleString()}
                            </p>

                            <p>
                                Status: <strong>{booking.status}</strong>
                            </p>

                            {booking.status === 'CONFIRMED' && (
                                <button
                                    className="cancel-button"
                                    onClick={() =>
                                        cancelBooking(booking.bookingId)
                                    }
                                >
                                    Cancel Booking
                                </button>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </section>
    );
}

export default MyBookings;
