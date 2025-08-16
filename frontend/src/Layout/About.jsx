import React from 'react';

const team = [
    {
        name: "Md. Imran Hossain",
        role: "221-15-5131",
        img: "https://randomuser.me/api/portraits/men/32.jpg"
    },
    {
        name: "Sarah Rahman",
        role: "Travel Consultant",
        img: "https://randomuser.me/api/portraits/women/44.jpg"
    },
    {
        name: "Tanvir Ahmed",
        role: "Tour Manager",
        img: "https://randomuser.me/api/portraits/men/65.jpg"
    },
    {
        name: "Nusrat Jahan",
        role: "Customer Support",
        img: "https://randomuser.me/api/portraits/women/68.jpg"
    },
    {
        name: "Rafiq Islam",
        role: "Digital Marketing Specialist",
        img: "https://randomuser.me/api/portraits/men/76.jpg"
    }
];

const About = () => {
    return (
        <div className="bg-white" style={{ marginTop: "90px" }}>
            {/* Hero Section */}
            <section className="relative bg-primary text-white py-20 px-4 text-center">
                <div className="max-w-3xl mx-auto">
                    <h1 className="text-4xl md:text-6xl font-bold mb-4">About Tourly</h1>
                    <p className="text-lg lg:text-lg font-medium mb-6">
                        Your trusted partner for unforgettable travel experiences in Bangladesh and beyond. We are passionate about creating journeys that inspire, connect, and leave lasting memories for every traveler.
                    </p>
                    <div className="flex justify-center">
                        <img
                            src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80"
                            alt="Travel"
                            className="rounded-2xl shadow-lg w-full max-w-xl border-4 border-white"
                        />
                    </div>
                </div>
            </section>

            {/* Company Info */}
            <section className="max-w-5xl mx-auto py-16 px-4">
                <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6 text-center">Who We Are</h2>
                <p className="text-lg text-gray-700 mb-6 text-center">
                    Tourly is a leading travel agency dedicated to providing exceptional journeys across Bangladesh and the world. With years of experience, our passionate team crafts personalized travel packages, group tours, and adventure experiences for every kind of traveler.
                </p>
                <div className="grid md:grid-cols-2 gap-10 mt-10">
                    <div>
                        <h3 className="text-2xl font-semibold text-primary mb-2">Our Mission</h3>
                        <p className="text-gray-700">
                            To inspire and enable people to explore the beauty of Bangladesh and the world, delivering memorable, safe, and sustainable travel experiences with a personal touch.
                        </p>
                    </div>
                    <div>
                        <h3 className="text-2xl font-semibold text-primary mb-2">Our Vision</h3>
                        <p className="text-gray-700">
                            To be the most trusted and innovative travel partner, setting new standards in customer satisfaction and responsible tourism.
                        </p>
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="bg-primary/5 py-16 px-4">
                <div className="max-w-5xl mx-auto">
                    <h2 className="text-3xl md:text-4xl font-bold text-primary mb-8 text-center">Why Choose Tourly?</h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="bg-white rounded-xl shadow p-6 text-center">
                            <div className="text-4xl text-primary mb-3">🌏</div>
                            <h4 className="font-bold text-lg mb-2">Expert Local Knowledge</h4>
                            <p className="text-gray-600">Our team knows Bangladesh inside out, ensuring authentic and unique experiences.</p>
                        </div>
                        <div className="bg-white rounded-xl shadow p-6 text-center">
                            <div className="text-4xl text-primary mb-3">🤝</div>
                            <h4 className="font-bold text-lg mb-2">Personalized Service</h4>
                            <p className="text-gray-600">We tailor every trip to your interests, preferences, and budget for a truly personal journey.</p>
                        </div>
                        <div className="bg-white rounded-xl shadow p-6 text-center">
                            <div className="text-4xl text-primary mb-3">⭐</div>
                            <h4 className="font-bold text-lg mb-2">Trusted & Reliable</h4>
                            <p className="text-gray-600">Thousands of happy travelers trust us for safe, seamless, and memorable adventures.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Meet the Team */}
            <section className="max-w-5xl mx-auto py-16 px-4">
                <h2 className="text-3xl md:text-4xl font-bold text-primary mb-8 text-center">Meet Our Team</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-8">
                    {team.map(member => (
                        <div key={member.name} className="bg-white rounded-xl shadow p-6 flex flex-col items-center">
                            <img
                                src={member.img}
                                alt={member.name}
                                className="w-24 h-24 rounded-full mb-4 object-cover border-4 border-primary"
                            />
                            <h4 className="font-bold text-lg text-primary">{member.name}</h4>
                            <p className="text-gray-600">{member.role}</p>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default About;