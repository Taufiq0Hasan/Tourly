import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import logo from '../assets/images/logo.svg';

const menuItems = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Destination', href: '/destination' },
    { name: 'Gallery', href: '/gallery' },
    { name: 'Pakages', href: '/pakages' },
    { name: 'BookList', href: '/book-list' },
    { name: 'Contact Us', href: '/contact' },
];

const Navbar = ({ isLoggedIn, setIsLoggedIn }) => {
    const navigate = useNavigate();// Import useNavigate from react-router-dom
    const location = useLocation();
    const [mobileOpen, setMobileOpen] = React.useState(false);

    const hideAuthButtons = location.pathname === '/login' || location.pathname === '/register';

    const handleMenuClick = () => setMobileOpen(true);
    const handleCloseMenu = () => setMobileOpen(false);
    const handleMenuItemClick = (href) => {
        setMobileOpen(false);
        navigate(href);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleLogout = () => {
        setIsLoggedIn(false);
        navigate('/');
    };

    return (
        <nav className="w-full fixed top-0 left-0 z-50 bg-base-100 shadow">
            <div className="flex items-center justify-between px-4 py-3 bg-base-100 shadow relative">
                {/* Left: Mobile menu icon (mobile only) and Logo */}
                <div className="flex items-center">
                    <button className="md:hidden mr-2" onClick={handleMenuClick}>
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    </button>
                    <img
                        src={logo}
                        alt="Logo"
                        className="h-10 w-20 mr-2 cursor-pointer"
                        onClick={() => handleMenuItemClick('/')}
                    />
                </div>
                {/* Center: Menu Items */}
                <ul className="hidden md:flex md:flex-row md:gap-8 items-center">
                    {/* map kore menu show */}
                    {menuItems.map(item => (
                        <li key={item.name}>
                            <button
                                className="text-base font-medium hover:text-primary transition bg-transparent border-none outline-none py-2 px-4"
                                onClick={() => handleMenuItemClick(item.href)}
                            >
                                {item.name}
                            </button>
                        </li>
                    ))}
                </ul>
                {/* Right: Auth Buttons */}
                <div className="ml-4 flex gap-3">
                    {!hideAuthButtons && !isLoggedIn && (
                        <>
                            <button
                                className="px-3 py-1 sm:px-5 sm:py-2 rounded-lg border border-primary text-primary bg-transparent font-semibold hover:bg-primary/10 transition text-sm sm:text-base"
                                onClick={() => navigate('/login')}
                            >
                                Log In
                            </button>
                            <button
                                className="px-3 py-1 sm:px-5 sm:py-2 rounded-lg border border-primary text-primary bg-transparent font-semibold hover:bg-primary/10 transition text-sm sm:text-base"
                                onClick={() => navigate('/register')}
                            >
                                Register
                            </button>
                        </>
                    )}
                    {!hideAuthButtons && isLoggedIn && (
                        <button
                            className="px-3 py-1 sm:px-5 sm:py-2 rounded-lg border border-primary text-primary bg-transparent font-semibold hover:bg-primary/10 transition text-sm sm:text-base"
                            onClick={handleLogout}
                        >
                            Logout
                        </button>
                    )}
                </div>
            </div>
            {/* Mobile Sidebar */}
            {mobileOpen && (
                <>
                    <div
                        className="fixed inset-0 bg-black bg-opacity-40 z-40"
                        onClick={handleCloseMenu}
                    />
                    <div className="fixed top-0 left-0 h-full w-64 bg-base-100 shadow-lg z-50 flex flex-col p-6 animate-slide-in">
                        <div className="flex items-center mb-8 justify-between">
                            <img
                                src={logo}
                                alt="Logo"
                                className="h-10 w-20 mr-2 cursor-pointer"
                                onClick={() => handleMenuItemClick('/')}
                            />
                            {/* Cross icon for closing sidebar */}
                            <button
                                className="ml-auto text-gray-500 hover:text-primary"
                                onClick={handleCloseMenu}
                                aria-label="Close menu"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>
                        <ul className="flex flex-col gap-4">
                            {menuItems.map(item => (
                                <li key={item.name}>
                                    <button
                                        className="text-base font-medium hover:text-primary transition bg-transparent border-none outline-none py-2 px-2 w-full text-left"
                                        onClick={() => handleMenuItemClick(item.href)}
                                    >
                                        {item.name}
                                    </button>
                                </li>
                            ))}
                        </ul>
                        <div className="flex flex-col gap-3 mt-8">
                            {!hideAuthButtons && !isLoggedIn && (
                                <>
                                    <button
                                        className="px-5 py-2 rounded-lg border border-primary text-primary bg-transparent font-semibold hover:bg-primary/10 transition"
                                        onClick={() => handleMenuItemClick('/login')}
                                    >
                                        Log In
                                    </button>
                                    <button
                                        className="px-5 py-2 rounded-lg border border-primary text-primary bg-transparent font-semibold hover:bg-primary/10 transition"
                                        onClick={() => handleMenuItemClick('/register')}
                                    >
                                        Register
                                    </button>
                                </>
                            )}
                            {!hideAuthButtons && isLoggedIn && (
                                <button
                                    className="px-5 py-2 rounded-lg border border-primary text-primary bg-transparent font-semibold hover:bg-primary/10 transition"
                                    onClick={handleLogout}
                                >
                                    Logout
                                </button>
                            )}
                        </div>
                    </div>
                    <style>
                        {`
                        @keyframes slide-in {
                            from { transform: translateX(-100%); }
                            to { transform: translateX(0); }
                        }
                        .animate-slide-in {
                            animation: slide-in 0.3s cubic-bezier(.4,0,.2,1) both;
                        }
                        `}
                    </style>
                </>
            )}
        </nav>
    );
};

export default Navbar;