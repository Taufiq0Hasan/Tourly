import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './layout/Home.jsx';
import About from './layout/About.jsx';
import Destination from './layout/Destination.jsx';
import Gallery from './layout/Gallery.jsx';
import Pakages from './layout/Pakages.jsx';
import BookNow from './layout/BookNow.jsx';
import Login from './Layout/Login.jsx';
import BookList from './Pages/BookList';

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/destination" element={<Destination />} />
                <Route path="/gallery" element={<Gallery />} />
                <Route path="/pakages" element={<Pakages />} />
                <Route path="/booknow" element={<BookNow />} />
                <Route path="/login" element={<Login />} />
                <Route path="/book-list" element={<BookList />} />
                {/* ...existing routes... */}
            </Routes>
        </Router>
    );
}

export default App;
