import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import img1 from '../assets/images/gallery-1.jpg';

const destinations = [
    {
        id: 1,
        name: "Cox's Bazar",
        image: img1,
        rating: 4.9,
        description: "Cox's Bazar is renowned for its sea beach, vibrant local life, and beautiful sunsets. It's a perfect destination for relaxation, adventure, and exploring the longest sea beach."
    },
    {
        id: 2,
        name: "Sajek Valley",
        image: img1,
        rating: 4.8,
        description: "Sajek Valley is famous for its green hills, floating clouds, and serene beauty. A must-visit for nature lovers and those seeking peace and adventure."
    },
    {
        id: 3,
        name: "Sylhet",
        image: img1,
        rating: 4.7,
        description: "Sylhet is known for lush tea gardens, waterfalls, and natural beauty. It's a tranquil destination for those who love greenery and scenic landscapes."
    },
    {
        id: 4,
        name: "Saint Martin's Island",
        image: img1,
        rating: 4.8,
        description: "Saint Martin's Island is Bangladesh's only coral island, famous for its blue water, coral reefs, and fresh seafood. A paradise for beach lovers."
    },
    {
        id: 5,
        name: "Sundarbans",
        image: img1,
        rating: 4.9,
        description: "The Sundarbans is the world's largest mangrove forest, home to the Royal Bengal Tiger and diverse wildlife. Explore its unique ecosystem and natural wonders."
    },
    {
        id: 6,
        name: "Bandarban",
        image: img1,
        rating: 4.7,
        description: "Bandarban is famous for its hills, tribal culture, and breathtaking landscapes. Ideal for trekking, adventure, and experiencing indigenous traditions."
    },
    {
        id: 7,
        name: "Rangamati",
        image: img1,
        rating: 4.6,
        description: "Rangamati is known for its beautiful lake, scenic beauty, and tribal heritage. Enjoy boat rides, local crafts, and peaceful surroundings."
    },
    {
        id: 8,
        name: "Kuakata",
        image: img1, rating: 4.5,
        description: "Kuakata, the 'Daughter of the Sea', is famous for its panoramic sea beach where you can enjoy both sunrise and sunset over the Bay of Bengal."
    },
    {
        id: 9,
        name: "Paharpur",
        image: img1, rating: 4.4,
        description: "Paharpur is famous for its ancient Buddhist monastery, a UNESCO World Heritage Site. Explore the ruins and learn about Bangladesh's rich history."
    },
    {
        id: 10,
        name: "Mahasthangarh",
        image: img1, rating: 4.3,
        description: "Mahasthangarh is an archaeological site with ancient ruins and historical significance. A great place for history enthusiasts and explorers."
    },
    {
        id: 11,
        name: "Srimangal",
        image: img1, rating: 4.7,
        description: "Srimangal is known for tea gardens, wildlife, and tranquil surroundings. Perfect for nature walks, bird watching, and enjoying fresh tea."
    },
    {
        id: 12,
        name: "Dinajpur",
        image: img1, rating: 4.2,
        description: "Dinajpur is famous for Kantajew Temple, mangoes, and historical sites. Experience the blend of culture, history, and natural beauty."
    },
    {
        id: 13,
        name: "Bagerhat",
        image: img1, rating: 4.5,
        description: "Bagerhat is known for its historic mosques, especially the Sixty Dome Mosque, a UNESCO site. Discover its rich Islamic architecture and heritage."
    },
    {
        id: 14,
        name: "Mymensingh",
        image: img1, rating: 4.1,
        description: "Mymensingh is known for its river, culture, and educational institutions. Enjoy river cruises, local cuisine, and cultural experiences."
    },
    {
        id: 15,
        name: "Comilla",
        image: img1, rating: 4.0,
        description: "Comilla is famous for its war cemetery, archaeological sites, and rich history. Explore ancient ruins and learn about Bangladesh's past."
    }
];

const CARDS_PER_PAGE = 8;

const Destination = () => {
    const [page, setPage] = useState(1);
    const navigate = useNavigate();
    const totalPages = Math.ceil(destinations.length / CARDS_PER_PAGE);
    const startIdx = (page - 1) * CARDS_PER_PAGE;
    const endIdx = startIdx + CARDS_PER_PAGE;
    const currentDestinations = destinations.slice(startIdx, endIdx);

    return (
        <div className="py-12 px-4" style={{ marginTop: "90px" }}>
            <h2 className="text-4xl font-bold text-center mb-12 text-primary">Popular Destination</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10 mx-auto justify-center items-center">
                {currentDestinations.map(dest => (
                    <div
                        key={dest.id}
                        className="relative group bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col h-[340px] w-full max-w-xs mx-auto hover:shadow-2xl transition-all duration-300"
                    >
                        <div className="relative">
                            <img
                                src={dest.image}
                                alt={dest.name}
                                className="w-full h-32 object-cover rounded-t-3xl group-hover:scale-105 transition-transform duration-300"
                            />
                            <div className="absolute top-4 left-4 bg-white/90 px-3 py-1 rounded-full flex items-center gap-1 shadow text-sm font-semibold text-primary">
                                <i className="fa fa-star text-yellow-500"></i>
                                {dest.rating}
                            </div>
                        </div>
                        <div className="flex-1 flex flex-col p-5">
                            <span className="font-bold text-xl text-primary mb-2 truncate">{dest.name}</span>
                            <p className="text-gray-600 text-sm mb-2 line-clamp-4">{dest.description}</p>
                            <div className="flex-1"></div>
                            <button
                                className="w-full py-2 rounded-xl bg-primary text-white font-semibold text-base mt-2 hover:bg-primary/90 transition"
                                onClick={() => navigate('/booknow')}
                            >
                                Book Now
                            </button>
                        </div>
                        <div className="absolute bottom-0 left-0 w-full h-2 bg-gradient-to-r from-primary/30 via-primary/10 to-transparent rounded-b-3xl"></div>
                    </div>
                ))}
            </div>
            <div className="flex justify-center gap-6 mt-8">
                <button
                    className="btn btn-outline btn-primary px-8 text-lg"
                    onClick={() => setPage(page - 1)}
                    disabled={page === 1}
                >
                    Previous
                </button>
                <button
                    className="btn btn-primary px-8 text-lg"
                    onClick={() => setPage(page + 1)}
                    disabled={page === totalPages}
                >
                    Next
                </button>
            </div>
        </div>
    );
};

export default Destination;