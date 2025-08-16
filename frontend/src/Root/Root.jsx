import React from 'react';
import Navbar from '../components/Navbar';
import { Outlet } from 'react-router-dom';
import Footer from '../components/Footer';

const Root = ({ isLoggedIn, setIsLoggedIn }) => {
    return (
        <div>
            <Navbar isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />
            <div>
                <Outlet context={{ isLoggedIn, setIsLoggedIn }} />
            </div>
            <Footer />
        </div>
    );
};

export default Root;