import React, { useState } from 'react';
import { FaUser, FaEnvelope, FaPhone, FaCalendarAlt } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { tourApi } from '../utils/api';
import './BookNow.css';

const packageOptions = [
    "Combo Package",
    "Honeymoon Package",
    "Weekly Package",
    "3 Days Package",
    "Adventure Package",
    "Luxury Package"
];

const hotelOptions = [
    "Hotel Sea Crown (Cox's Bazar)",
    "Royal Tulip Sea Pearl Beach Resort (Cox's Bazar)",
    "Hill View Resort (Bandarban)",
    "Green Leaf Guest House (Srimangal)",
    "Jaflong Valley Boarding (Jaflong)",
    "Hotel Kantojiu Palace (Kantojiyu Temple)",
    "Balashighat River View Inn (Gaibanda Balashighat)",
    "Naval Academy Guest House (Naval Academy)",
    "European Board Club (European Board Club)",
    "Sajek Resort (Shajek)"
];

const BookNow = () => {
    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
        travelers: 1,
        date: "",
        package: packageOptions[0],
        hotel: "",
        requests: ""
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [emailError, setEmailError] = useState("");
    const [formErrors, setFormErrors] = useState({});

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: value }));
        if (name === "email") {
            validateEmail(value);
        }
    };

    const validateEmail = (email) => {
        // Only allow emails ending with @gmail.com, @yahoo.com, or @diu.edu.bd
        const regex = /^[a-zA-Z0-9._%+-]+@(gmail\.com|yahoo\.com|diu\.edu\.bd)$/;
        if (!regex.test(email)) {
            setEmailError("Email must be a valid @gmail.com, @yahoo.com, or @diu.edu.bd address");
        } else {
            setEmailError("");
        }
    };

    const validateForm = () => {
        const errors = {};
        let isValid = true;

        if (!form.name?.trim()) {
            errors.name = 'Name is required';
            isValid = false;
        }

        if (!form.email) {
            errors.email = 'Email is required';
            isValid = false;
        } else if (emailError) {
            isValid = false;
        }

        if (!form.phone?.trim()) {
            errors.phone = 'Phone number is required';
            isValid = false;
        }

        if (!form.date) {
            errors.date = 'Date is required';
            isValid = false;
        }

        if (!form.hotel) {
            errors.hotel = 'Please select a hotel';
            isValid = false;
        }

        setFormErrors(errors);
        return isValid;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        validateEmail(form.email);
        
        if (!validateForm()) {
            return;
        }

        try {
            setIsSubmitting(true);
            
            // Prepare booking data
            const bookingData = {
                name: form.name.trim(),
                email: form.email.trim(),
                phone: form.phone.trim(),
                travelers: parseInt(form.travelers, 10),
                date: form.date,
                package: form.package,
                hotel: form.hotel,
                specialRequests: form.requests || 'No special requests'
            };

            // Send booking to backend
            await tourApi.createTour(bookingData);
            
            // Show success message
            toast.success('Your booking has been confirmed! We\'ll contact you soon.');
            
            // Reset form
            setForm({
                name: "",
                email: "",
                phone: "",
                travelers: 1,
                date: "",
                package: packageOptions[0],
                hotel: "",
                requests: ""
            });
            
        } catch (error) {
            console.error('Booking error:', error);
            toast.error(error.message || 'Failed to submit booking. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div style={{
            minHeight: "100vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "#f3f4f6"
        }}>
            <form
                style={{
                    background: "#fff",
                    padding: "2rem",
                    borderRadius: "1rem",
                    boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
                    width: "100%",
                    maxWidth: "400px"
                }}
                onSubmit={handleSubmit}
            >
                <h2 style={{
                    textAlign: "center",
                    marginTop: "1.5rem",
                    marginBottom: "1rem",
                    color: "#4f46e5",
                    fontWeight: 700,
                    fontSize: "1.8rem" // increased h2 font size
                }}>Book Now</h2>
                <div className="input-group">
                    <FaUser className="input-icon" />
                    <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Full Name"
                        required
                        className={formErrors.name ? 'error' : ''}
                    />
                </div>
                {formErrors.name && (
                    <div className="error-message">{formErrors.name}</div>
                )}
                <div className="input-group">
                    <FaEnvelope className="input-icon" />
                    <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="Email Address"
                        required
                        className={emailError || formErrors.email ? 'error' : ''}
                    />
                </div>
                {(emailError || formErrors.email) && (
                    <div className="error-message">
                        {emailError || formErrors.email}
                    </div>
                )}
                <div className="input-group">
                    <FaPhone className="input-icon" />
                    <input
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="Phone Number"
                        required
                        className={formErrors.phone ? 'error' : ''}
                    />
                </div>
                {formErrors.phone && (
                    <div className="error-message">{formErrors.phone}</div>
                )}
                <div className="input-group">
                    <input
                        type="number"
                        name="travelers"
                        value={form.travelers}
                        min={1}
                        max={20}
                        placeholder="Number of Travelers"
                        className="w-full p-2 border rounded"
                    />
                </div>
                <div className="input-group">
                    <FaCalendarAlt className="input-icon" />
                    <input
                        type="date"
                        name="date"
                        value={form.date}
                        onChange={handleChange}
                        min={new Date().toISOString().split('T')[0]}
                        required
                        className={formErrors.date ? 'error' : ''}
                    />
                </div>
                {formErrors.date && (
                    <div className="error-message">{formErrors.date}</div>
                )}
                <div className="input-group">
                    <select
                        name="package"
                        value={form.package}
                        onChange={handleChange}
                        required
                        style={{
                            width: "100%",
                            padding: "0.75rem 1rem 0.75rem 2.7rem",
                            border: "1.5px solid #e0e7ff",
                            borderRadius: "0.8rem",
                            background: "#f1f5f9",
                            fontSize: "1rem",
                            color: "#22223b",
                            outline: "none",
                            transition: "border 0.3s, box-shadow 0.3s"
                        }}
                    >
                        {packageOptions.map(pkg => (
                            <option key={pkg} value={pkg}>{pkg}</option>
                        ))}
                    </select>
                </div>
                <div className="input-group">
                    <select
                        name="hotel"
                        value={form.hotel}
                        onChange={handleChange}
                        className={`w-full p-2 border rounded ${formErrors.hotel ? 'error' : ''}`}
                        required
                    >
                        <option value="">Select a Hotel</option>
                        {hotelOptions.map((hotel) => (
                            <option key={hotel} value={hotel}>
                                {hotel}
                            </option>
                        ))}
                    </select>
                </div>
                {formErrors.hotel && (
                    <div className="error-message">{formErrors.hotel}</div>
                )}
                <div className="input-group">
                    <textarea
                        name="requests"
                        value={form.requests}
                        onChange={handleChange}
                        placeholder="Special Requests (optional)"
                        rows={3}
                        style={{
                            width: "100%",
                            padding: "0.75rem 1rem 0.75rem 2.7rem",
                            border: "1.5px solid #e0e7ff",
                            borderRadius: "0.8rem",
                            background: "#f1f5f9",
                            fontSize: "1rem",
                            color: "#22223b",
                            outline: "none",
                            transition: "border 0.3s, box-shadow 0.3s",
                            resize: "vertical"
                        }}
                    />
                </div>
                <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition duration-300 ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
                >
                    {isSubmitting ? (
                        <span className="flex items-center justify-center">
                            <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Processing...
                        </span>
                    ) : 'Book Now'}
                </button>
            </form>
        </div>
    );
};

export default BookNow;
