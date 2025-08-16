import React, { useState } from 'react';
import Banner from '../Components/Banner.jsx';
// Swiper imports
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import { Pagination } from 'swiper/modules';
import image1 from '../assets/images/gallery-1.jpg';
import { useNavigate } from 'react-router-dom';

// Static destination data
const destinations = [
    {
        id: 1,
        name: "Cox's Bazar",
        image: image1,
        rating: 4.9,
        description: "Cox's Bazar is renowned for having the world's longest natural sea beach. Visitors enjoy stunning sunsets, vibrant local life, fresh seafood, and a lively beach culture. It's a must-visit for relaxation, adventure, and scenic beauty in Bangladesh."
    },
    {
        id: 2,
        name: "Sajek Valley",
        image: image1,
        rating: 4.8,
        description: "Sajek Valley, located in Rangamati, is famous for its breathtaking hills, floating clouds, and serene nature. The valley offers panoramic views, tribal culture, and peaceful resorts, making it a perfect destination for nature lovers and explorers."
    },
    {
        id: 3,
        name: "Sylhet",
        image: image1,
        rating: 4.7,
        description: "Sylhet is known for its lush tea gardens, beautiful waterfalls, and the unique Ratargul Swamp Forest. The region is rich in natural beauty, spiritual sites, and offers a tranquil escape for travelers seeking peace and scenic landscapes."
    },
    {
        id: 4,
        name: "Saint Martin's Island",
        image: image1,
        rating: 4.8,
        description: "Saint Martin's Island is Bangladesh's only coral island, celebrated for its crystal-clear water, peaceful beaches, and vibrant marine life. It's a paradise for beach lovers, offering relaxation, adventure, and unforgettable ocean views."
    },
    {
        id: 5,
        name: "Sundarbans",
        image: image1,
        rating: 4.9,
        description: "The Sundarbans is the world's largest mangrove forest, home to the Royal Bengal Tiger and diverse wildlife. Visitors explore winding rivers, dense forests, and unique flora and fauna, making it an extraordinary destination for adventure and nature."
    }
];

// Example: longer descriptions for packages
const packages = [
    {
        id: 1,
        name: "Combo Package",
        description: "Explore multiple destinations in one trip. This package includes guided tours, comfortable accommodation, and local experiences. Perfect for families and groups who want to see the best of Bangladesh in a single journey.",
        price: "৳ 15,000",
        tag: "Best Value"
    },
    {
        id: 2,
        name: "Honeymoon Package",
        description: "Romantic getaway for couples. Enjoy luxury stays, candlelight dinners, and special surprises. This package is designed to create unforgettable memories for newlyweds or couples celebrating anniversaries.",
        price: "৳ 25,000",
        tag: "Couple Special"
    },
    {
        id: 3,
        name: "Weekly Package",
        description: "Spend a week exploring the best spots. Includes 7 nights in premium hotels, daily breakfast, and curated excursions. Ideal for travelers who want a relaxed and immersive experience.",
        price: "৳ 18,000",
        tag: "Long Stay"
    },
    {
        id: 4,
        name: "3 Days Package",
        description: "Short trip for a quick refresh. Enjoy 3 days of adventure, sightseeing, and relaxation. Includes transport, accommodation, and local guide. Great for a weekend escape.",
        price: "৳ 8,000",
        tag: "Weekend"
    },
    {
        id: 5,
        name: "Adventure Package",
        description: "Thrilling adventures including trekking, river cruises, and wildlife safaris. Perfect for adrenaline seekers and nature lovers.",
        price: "৳ 20,000",
        tag: "Adventure"
    },
    {
        id: 6,
        name: "Luxury Package",
        description: "Experience Bangladesh in style with luxury hotels, private tours, and gourmet dining. For those who want the very best.",
        price: "৳ 40,000",
        tag: "Luxury"
    }
];

const Home = () => {
    const navigate = useNavigate();
    const [pkgIndex, setPkgIndex] = useState(0);

    const totalPackages = packages.length;
    const prevPkg = () => setPkgIndex(pkgIndex === 0 ? totalPackages - 1 : pkgIndex - 1);
    const nextPkg = () => setPkgIndex(pkgIndex === totalPackages - 1 ? 0 : pkgIndex + 1);

    return (
        <div style={{ marginTop: "90px" }} className="w-full">
            <div className="bg-white">
                <Banner />
            </div>
            {/* Popular Destination Section */}
            <section className="py-8 sm:py-12 px-2 sm:px-4 mt-6 sm:mt-10">
                <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold text-center mb-4 text-primary">Popular Destination</h2>
                <p className="text-center text-sm sm:text-white max-w-2xl mx-auto mb-8 sm:mb-14 text-gray-700">
                    Travel opens our eyes to the world's vast tapestry, weaving stories of cultures, unraveling the mysteries of landscapes, and stitching our souls with the threads of adventure
                </p>
                <Swiper
                    spaceBetween={16}
                    slidesPerView={1.1}
                    breakpoints={{
                        480: { slidesPerView: 1.3 },
                        640: { slidesPerView: 2.2 },
                        1024: { slidesPerView: 3.2 },
                        1280: { slidesPerView: 4 }
                    }}
                    pagination={{ clickable: true }}
                    modules={[Pagination]}
                    className="my-8"
                    style={{ paddingBottom: "2.5rem" }}
                >
                    {destinations.map(dest => (
                        <SwiperSlide key={dest.id}>
                            <div className="relative group bg-white rounded-[2rem] shadow-xl overflow-hidden flex flex-col h-[320px] sm:h-[400px] w-[90vw] max-w-[320px] mx-auto hover:shadow-2xl transition-all duration-300 border border-gray-100">
                                <div className="relative">
                                    <img
                                        src={dest.image}
                                        alt={dest.name}
                                        className="w-full h-28 sm:h-44 object-cover rounded-t-[2rem] group-hover:scale-105 transition-transform duration-300"
                                    />
                                    <div className="absolute top-3 sm:top-4 left-3 sm:left-4 bg-white/90 px-2 sm:px-3 py-1 rounded-full flex items-center gap-1 shadow text-xs sm:text-sm font-semibold text-primary">
                                        <i className="fa fa-star text-yellow-500"></i>
                                        {dest.rating}
                                    </div>
                                </div>
                                <div className="flex-1 flex flex-col p-3 sm:p-5">
                                    <span className="font-bold text-base sm:text-lg text-primary mb-1 truncate">{dest.name}</span>
                                    <p className="text-gray-600 text-xs sm:text-sm mb-2 sm:mb-4 line-clamp-4">{dest.description}</p>
                                    <div className="flex-1"></div>
                                    <button
                                        className="w-full py-2 rounded-xl bg-primary text-white font-semibold text-xs sm:text-base mt-2 hover:bg-primary/90 transition"
                                        onClick={() => navigate('/booknow')}
                                    >
                                        Book Now
                                    </button>
                                </div>
                                <div className="absolute bottom-0 left-0 w-full h-2 bg-gradient-to-r from-primary/30 via-primary/10 to-transparent rounded-b-[2rem]"></div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
                <div className="flex justify-center mt-4 sm:mt-6">
                    <button
                        className="btn btn-primary px-6 sm:px-10 py-4 sm:py-6 mt-4 sm:mt-6 rounded-3xl text-sm sm:text-base"
                        onClick={() => {
                            navigate('/destination');
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                    >
                        More Destination
                    </button>
                </div>
            </section>

            {/* Popular Packages Section */}
            <section className="py-8 sm:py-12 px-2 sm:px-4">
                <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold text-primary mb-6 sm:mb-8 text-center">Popular Pakages</h2>
                <div className="flex flex-col items-center">
                    <div className="relative w-full flex justify-center items-center">
                        <button
                            className="absolute left-0 top-1/2 -translate-y-1/2 btn btn-circle btn-primary btn-outline z-10"
                            onClick={prevPkg}
                            aria-label="Previous Package"
                        >
                            <i className="fa fa-chevron-left"></i>
                        </button>
                        <div className="w-full md:w-[80%] mx-auto flex justify-center">
                            <div className="card card-side bg-base-300 shadow-xl w-full min-h-[320px] sm:min-h-[420px] transition-all duration-500 ease-in-out flex flex-col md:flex-row">
                                <figure className="w-full md:w-1/3 flex items-center justify-center p-3 sm:p-6 bg-primary/10">
                                    <img
                                        src={image1}
                                        alt={packages[pkgIndex].name}
                                        className="rounded-xl object-cover w-full h-28 sm:h-40 md:h-72"
                                    />
                                </figure>
                                <div className="w-full md:w-2/3 flex flex-col md:flex-row">
                                    <div className="flex-1 flex flex-col justify-center p-3 sm:p-4 md:p-8">
                                        <h3 className="text-base sm:text-xl md:text-3xl font-bold text-primary mb-2 flex items-center gap-2">
                                            {packages[pkgIndex].name}
                                            <span className="badge badge-primary badge-outline">{packages[pkgIndex].tag}</span>
                                        </h3>
                                        <p className="text-gray-700 mb-2 sm:mb-4 text-xs sm:text-base md:text-lg">{packages[pkgIndex].description}</p>
                                    </div>
                                    <div className="flex flex-col justify-center items-center p-3 sm:p-4 md:p-8 border-t md:border-t-0 md:border-l border-gray-100">
                                        <span className="text-xs sm:text-xl md:text-2xl font-bold text-green-600 mb-2 sm:mb-4">{packages[pkgIndex].price}</span>
                                        <button
                                            className="btn btn-primary btn-wide text-xs sm:text-base md:text-lg rounded-xl mt-2 sm:mt-4"
                                            onClick={() => navigate('/booknow')}
                                        >
                                            Book Now
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <button
                            className="absolute right-0 top-1/2 -translate-y-1/2 btn btn-circle btn-primary btn-outline z-10"
                            onClick={nextPkg}
                            aria-label="Next Package"
                        >
                            <i className="fa fa-chevron-right"></i>
                        </button>
                    </div>
                    <div className="flex justify-center mt-4 sm:mt-6 gap-2">
                        {packages.map((_, idx) => (
                            <span
                                key={idx}
                                className={`inline-block w-3 h-3 rounded-full transition-all duration-300 ${pkgIndex === idx ? 'bg-primary scale-125' : 'bg-gray-300'}`}
                            />
                        ))}
                    </div>
                    <div className="flex justify-center mt-6 sm:mt-8">
                        <button
                            className="btn btn-primary px-6 sm:px-10 py-4 sm:py-6 mt-4 sm:mt-6 rounded-3xl text-sm sm:text-base"
                            onClick={() => {
                                navigate('/pakages');
                                window.scrollTo({ top: 0, behavior: 'smooth' });
                            }}
                        >
                            More Pakages
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;