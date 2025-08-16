import React, { useEffect, useState } from 'react';
import axios from 'axios';
import '../Layout/BookNow.css';

const BookList = () => {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        axios.get('/api/bookings')
            .then(res => {
                setBookings(res.data);
                setLoading(false);
            })
            .catch(() => {
                setError('Failed to fetch bookings');
                setLoading(false);
            });
    }, []);

    if (loading) return <div className="booklist-container">Loading...</div>;
    if (error) return <div className="booklist-container">{error}</div>;

    return (
        <div className="booklist-container">
            <div className="booklist-title">Your Booked Packages</div>
            {bookings.length === 0 ? (
                <div>No bookings found.</div>
            ) : (
                bookings.map(book => (
                    <div className="book-item" key={book.id || book._id}>
                        <div className="book-info">
                            <div><strong>Package:</strong> {book.packageName}</div>
                            <div><strong>Date:</strong> {book.date}</div>
                            <div><strong>Status:</strong> {book.status}</div>
                        </div>
                    </div>
                ))
            )}
        </div>
    );
};

export default BookList;
