
function EventList({ events, loading, error, onBook }) {
    if (loading) {
        return <p className="loading-message">Loading events...</p>;
    }

    if (error) {
        return <p className="error-message">{error}</p>;
    }

    if (events.length === 0) {
        return <p className="empty-message">No events available right now.</p>;
    }

    return (
        <section className="events-section">
            <h2>Explore Upcoming Events</h2>
            <p className="section-subtitle">
                Find your next unforgettable experience.
            </p>

            <div className="event-grid">
                {events.map((event) => (
                    <div className="event-card" key={event.id}>
                        <div className="event-card-content">
                            <span className="event-category">LIVE EVENT</span>

                            <h3>{event.eventName}</h3>

                            <p>📍 {event.venue}</p>

                            <p>
                                📅 {new Date(event.eventDateTime).toLocaleString()}
                            </p>

                            <p>🎟️ {event.availableSeats} seats available</p>

                            <div className="event-card-footer">
                                <strong>₹{event.ticketPrice}</strong>

                                <button
                                    onClick={() => onBook(event)}
                                    disabled={event.availableSeats < 1}
                                >
                                    {event.availableSeats > 0
                                        ? 'Book Tickets'
                                        : 'Sold Out'}
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default EventList;
