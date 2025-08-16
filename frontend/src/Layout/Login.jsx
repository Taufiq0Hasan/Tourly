import React, { useState } from "react";
import { useNavigate, useOutletContext } from "react-router-dom";
import { login } from '../services/authService';

const Login = ({ setIsLoggedIn: setIsLoggedInProp }) => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [accepted, setAccepted] = useState(false);
  const navigate = useNavigate();
  // Support both prop and context for setIsLoggedIn
  const outletContext = useOutletContext && useOutletContext();
  const setIsLoggedIn =
    setIsLoggedInProp || (outletContext && outletContext.setIsLoggedIn);

  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (name === "terms") {
      setAccepted(checked);
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!accepted) {
      setError('You must accept the Terms and Conditions.');
      return;
    }

    if (!form.email || !form.password) {
      setError('Please fill in all fields');
      return;
    }

    try {
      setIsLoading(true);
      setError('');
      
      await login({
        email: form.email,
        password: form.password
      });

      // Update authentication state
      if (setIsLoggedIn) setIsLoggedIn(true);
      
      // Redirect to home page
      navigate('/');
    } catch (err) {
      console.error('Login error:', err);
      setError(err.message || 'Failed to login. Please check your credentials and try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      className="flex items-center justify-center bg-gradient-to-br from-blue-100 via-primary/10 to-white px-4"
      style={{ marginTop: "90px", minHeight: "60vh" }}
    >
      <form
        className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8 flex flex-col gap-6"
        onSubmit={handleSubmit}
        style={{ boxShadow: "0 8px 32px rgba(31,38,135,0.15)" }}
      >
        <h2 className="text-3xl font-bold text-primary text-center mb-2">
          Log In
        </h2>
        <div className="flex flex-col gap-2">
          <label htmlFor="email" className="font-medium text-gray-700">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            required
            className="px-4 py-3 rounded-lg border border-gray-200 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary text-base text-black"
            placeholder="Enter your email"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="password" className="font-medium text-gray-700">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            required
            className="px-4 py-3 rounded-lg border border-gray-200 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary text-base text-black"
            placeholder="Enter your password"
          />
        </div>
        <div className="flex justify-end">
          <a href="#" className="text-primary text-sm hover:underline">
            Forgotten password?
          </a>
        </div>
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            id="terms"
            name="terms"
            checked={accepted}
            onChange={handleChange}
            className="accent-primary"
            required
          />
          <label htmlFor="terms" className="text-sm text-gray-700">
            I accept the{" "}
            <a href="#" className="text-primary underline">
              Terms and Conditions
            </a>
          </label>
        </div>
        {error && (
          <div className="text-red-500 text-sm mb-4 p-2 bg-red-50 rounded">
            {error}
          </div>
        )}
        <button
          type="submit"
          disabled={isLoading}
          className={`w-full ${isLoading ? 'bg-primary/70' : 'bg-primary hover:bg-primary/90'} text-white py-3 rounded-lg font-medium transition duration-300 mt-4 flex items-center justify-center`}
        >
          {isLoading ? (
            <>
              <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Logging in...
            </>
          ) : 'Log In'}
        </button>
      </form>
    </div>
  );
};

export default Login;
