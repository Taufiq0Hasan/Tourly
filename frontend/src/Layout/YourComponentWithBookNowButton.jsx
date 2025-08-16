import { useNavigate } from 'react-router-dom';

// ...existing imports

function YourComponentWithBookNowButton() {
    const navigate = useNavigate();

    return (
        <div>
            {/* ...existing content... */}
            <button onClick={() => navigate('/booknow')}>Book Now</button>
            {/* ...existing content... */}
        </div>
    );
}

export default YourComponentWithBookNowButton;