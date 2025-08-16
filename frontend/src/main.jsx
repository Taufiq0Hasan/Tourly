import { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './index.css'
import App from './App.jsx'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import Root from './root/Root.jsx';
import Home from './layout/Home.jsx';
import About from './layout/About.jsx';
import Destination from './layout/Destination.jsx';
import Contact from './Layout/Contact.jsx';
import Pakages from './layout/Pakages.jsx';
import Gallery from './layout/Gallery.jsx';
import BookNow from './layout/BookNow.jsx';
import Login from './Layout/Login.jsx';
import Register from './Layout/Register.jsx';
import BookList from './Pages/BookList.jsx';

function AppWithAuth() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const router = createBrowserRouter([
    {
      path: "/",
      element: <Root isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />,
      children: [
        {
          path: "/",
          element: <Home />
        },
        {
          path: "/about",
          element: <About />
        },
        {
          path: "/destination",
          element: <Destination />
        },
        {
          path: "/contact",
          element: <Contact />
        },
        {
          path: "/pakages",
          element: <Pakages />
        },
        {
          path: "/gallery",
          element: <Gallery />
        },
        {
          path: "/booknow",
          element: <BookNow />
        },
        {
          path: "/login",
          element: <Login setIsLoggedIn={setIsLoggedIn} />
        },
        {
          path: "/register",
          element: <Register setIsLoggedIn={setIsLoggedIn} />
        },
        {
          path: "/book-list",
          element: <BookList />
        }
      ]
    },
  ]);

  return <RouterProvider router={router} />;
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AppWithAuth />
    <ToastContainer 
      position="top-right"
      autoClose={3000}
      hideProgressBar={false}
      newestOnTop={false}
      closeOnClick
      rtl={false}
      pauseOnFocusLoss
      draggable
      pauseOnHover
      theme="light"
    />
  </StrictMode>,
)
