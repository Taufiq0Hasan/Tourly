import React from 'react';
import { useNavigate } from 'react-router-dom';
import banner from '../assets/images/hero-banner.jpg'; // Assuming you have some styles for the banner

const Banner = () => {
    const navigate = useNavigate();
    return (
        <section
            className="relative flex flex-col items-center justify-center min-h-[60vh] bg-cover bg-center text-center px-4 py-20"
            style={{ backgroundImage:  `url(${banner})` }}
        >
            {/* Overlay for opacity */}
            <div className="absolute inset-0 bg-black opacity-50"></div>
            {/* Content */}
            <div className="relative z-10 flex flex-col items-center">
                <h1 className="text-4xl md:text-8xl font-bold mb-6">Journey to <br /> explore <br /> world</h1>
                <p className="text-[16px] max-w-2xl mb-8">
                    Travel isn't just about crossing borders; it's about crossing boundaries within ourselves, discovering the world and its wonders while finding pieces of our own story scattered across the globe
                </p>
                <div className="flex gap-4 mb-4">
                    <button className="btn btn-outline btn-primary px-9 py-6 rounded-3xl ">Learn More</button>
                    <button
                        className="btn btn-primary px-10 py-6 rounded-3xl"
                        onClick={() => navigate('/booknow')}
                    >
                        Book Now
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Banner;