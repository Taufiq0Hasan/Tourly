import React, { useState } from 'react';
import img1 from '../assets/images/gallery-1.jpg';
import img2 from '../assets/images/gallery-2.jpg';
import img3 from '../assets/images/gallery-3.jpg';
import img4 from '../assets/images/gallery-4.jpg';
import img5 from '../assets/images/gallery-5.jpg';
import img6 from '../assets/images/gallery-5.jpg';

const initialImages = [img1, img2, img3, img4, img5, img6];

const Gallery = () => {
    const [images, setImages] = useState(initialImages);

    // Handle file upload
    const handleUpload = (e) => {
        const files = Array.from(e.target.files);
        files.forEach(file => {
            const reader = new FileReader();
            reader.onload = (ev) => {
                setImages(prev => [ev.target.result, ...prev]);
            };
            reader.readAsDataURL(file);
        });
    };

    return (
        <div className="py-12 px-4 min-h-screen flex flex-col items-center bg-base-100" style={{ marginTop: "90px" }}>
            <h2 className="text-4xl font-bold text-primary mb-8 text-center">Photo's From Travellers</h2>
            {/* Attractive centered upload section */}
            <div className="mb-8 w-full flex justify-center">
                <label className="flex flex-col items-center gap-3 bg-white rounded-xl shadow-lg px-8 py-6 border border-primary/30">
                    <span className="text-lg font-semibold text-primary">Upload Your Travel Photo</span>
                    <input
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={handleUpload}
                        className="file-input file-input-bordered file-input-primary w-full max-w-xs"
                    />
                </label>
            </div>
            <p className="text-center text-lg max-w-2xl mx-auto mb-10 text-gray-700">
                In a traveling photo gallery, snapshots become stories, each frame a window to wanderlust, inviting us to journey through captured moments and immerse ourselves in the art of exploration.
            </p>
            {/* Masonry layout using CSS columns */}
            <div className="w-full flex justify-center">
                <div className="mb-8 w-full max-w-5xl columns-1 sm:columns-2 md:columns-3 lg:columns-4 xl:columns-5 gap-0">
                    {images.map((img, idx) => (
                        <div
                            key={idx}
                            className="mb-8 mx-3 break-inside-avoid rounded-xl overflow-hidden shadow-lg hover:scale-105 transition-all duration-300 bg-white"
                        >
                            <img src={img} alt={`Gallery ${idx + 1}`} className="w-full object-cover" style={{ height: "320px" }} />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Gallery;
