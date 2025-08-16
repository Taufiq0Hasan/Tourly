import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const BookNow = () => {
    const [formData, setFormData] = useState({
        // ...your form data states
    });
    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('/api/bookings', formData);
            navigate('/book-list'); // Redirect to BookList after booking
        } catch (err) {
            console.error(err);
            // ...error handling...
        }
    };

    return (
        <div className="booknow-container">
            <h1>Book Now</h1>
            <form className="booknow-form" onSubmit={handleSubmit}>
                {/* ...existing form fields... */}
                <button className="booknow-btn" type="submit">Book Now</button>
            </form>
        </div>
    );
};

export default BookNow;