import React, { useState } from 'react';
import img1 from '../assets/images/gallery-1.jpg';
import { useNavigate } from 'react-router-dom';

const packages = [
    {
        id: 1,
        name: "Combo Package",
        description: "Explore multiple destinations in one trip. This package includes guided tours, comfortable accommodation, and local experiences. Perfect for families and groups who want to see the best of Bangladesh in a single journey.",
        offer: "Save 20% on group bookings!",
        price: "৳ 15,000",
        details: "Includes hotel, transport, and guided tours.",
        tag: "Best Value"
    },
    {
        id: 2,
        name: "Honeymoon Package",
        description: "Romantic getaway for couples. Enjoy luxury stays, candlelight dinners, and special surprises. This package is designed to create unforgettable memories for newlyweds or couples celebrating anniversaries.",
        offer: "Free candlelight dinner!",
        price: "৳ 25,000",
        details: "Includes luxury stay, meals, and sightseeing.",
        tag: "Couple Special"
    },
    {
        id: 3,
        name: "Weekly Package",
        description: "Spend a week exploring the best spots. Includes 7 nights in premium hotels, daily breakfast, and curated excursions. Ideal for travelers who want a relaxed and immersive experience.",
        offer: "Get 1 night free!",
        price: "৳ 18,000",
        details: "Includes 7 nights stay, breakfast, and local tours.",
        tag: "Long Stay"
    },
    {
        id: 4,
        name: "3 Days Package",
        description: "Short trip for a quick refresh. Enjoy 3 days of adventure, sightseeing, and relaxation. Includes transport, accommodation, and local guide. Great for a weekend escape.",
        offer: "Free local guide!",
        price: "৳ 8,000",
        details: "Includes 3 nights stay and transport.",
        tag: "Weekend"
    },
    {
        id: 5,
        name: "Adventure Package",
        description: "Thrilling adventures including trekking, river cruises, and wildlife safaris. Perfect for adrenaline seekers and nature lovers.",
        offer: "Free adventure gear!",
        price: "৳ 20,000",
        details: "Includes gear, guides, and all fees.",
        tag: "Adventure"
    },
    {
        id: 6,
        name: "Luxury Package",
        description: "Experience Bangladesh in style with luxury hotels, private tours, and gourmet dining. For those who want the very best.",
        offer: "VIP airport pickup!",
        price: "৳ 40,000",
        details: "Includes luxury hotels, private car, and fine dining.",
        tag: "Luxury"
    }
];

const CARDS_PER_PAGE = 3;

const Pakages = () => {
    const [page, setPage] = useState(1);
    const navigate = useNavigate();
    const totalPages = Math.ceil(packages.length / CARDS_PER_PAGE);
    const startIdx = (page - 1) * CARDS_PER_PAGE;
    const endIdx = startIdx + CARDS_PER_PAGE;
    const currentPackages = packages.slice(startIdx, endIdx);

    return (
        <div className="py-8 sm:py-12 px-2 sm:px-4 flex flex-col items-center min-h-screen" style={{ marginTop: "90px" }}>
            <h2 className="text-2xl sm:text-4xl font-bold text-primary mb-6 sm:mb-10 text-center">Your Pakages</h2>
            <div className="w-full flex flex-col items-center gap-6 sm:gap-8">
                {currentPackages.map(pkg => (
                    <div
                        key={pkg.id}
                        className="card card-side flex flex-col md:flex-row bg-gradient-to-br from-primary/10 via-blue-100 to-white shadow-xl w-full md:w-[80%] mx-auto"
                        style={{ minWidth: 0 }}
                    >
                        <figure className="w-full md:w-1/3 flex items-center justify-center p-4 sm:p-6 bg-primary/10 min-w-0">
                            <img
                                src={img1}
                                alt={pkg.name}
                                className="rounded-xl object-cover w-full h-40 sm:h-64 md:h-72"
                                style={{ minWidth: 0 }}
                            />
                        </figure>
                        <div className="w-full md:w-2/3 flex flex-col md:flex-row min-w-0">
                            <div className="flex-1 flex flex-col justify-center p-4 sm:p-8 min-w-0">
                                <h3 className="text-xl sm:text-3xl font-bold text-primary mb-2 flex flex-wrap items-center gap-2 break-words">
                                    <span className="break-words">{pkg.name}</span>
                                    <span className="badge badge-primary badge-outline whitespace-nowrap">{pkg.tag}</span>
                                </h3>
                                <p className="text-gray-700 mb-2 sm:mb-4 text-base sm:text-lg break-words">{pkg.description}</p>
                            </div>
                            <div className="flex flex-col justify-center items-center p-4 sm:p-8">
                                <span className="badge badge-success mb-2">{pkg.offer}</span>
                                <span className="text-lg sm:text-2xl font-bold text-green-600 mb-2">{pkg.price}</span>
                                <span className="text-xs sm:text-sm text-gray-500 mb-2 sm:mb-4">{pkg.details}</span>
                                <button
                                    className="btn btn-primary btn-wide text-base sm:text-lg rounded-xl mt-2"
                                    onClick={() => {
                                        navigate('/booknow');
                                        window.scrollTo({ top: 0, behavior: 'smooth' });
                                    }}
                                >
                                    Book Now
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            <div className="flex justify-center gap-4 sm:gap-6 mt-6 sm:mt-8">
                <button
                    className="btn btn-outline btn-primary px-6 sm:px-8 text-base sm:text-lg"
                    onClick={() => setPage(page - 1)}
                    disabled={page === 1}
                >
                    Previous
                </button>
                <button
                    className="btn btn-primary px-6 sm:px-8 text-base sm:text-lg"
                    onClick={() => setPage(page + 1)}
                    disabled={page === totalPages}
                >
                    Next
                </button>
            </div>
        </div>
    );
};

export default Pakages;