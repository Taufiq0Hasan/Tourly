import { authApi } from "../utils/api";
import { toast } from 'react-toastify';

// Store token in localStorage
const setAuthToken = (token) => {
  if (token) {
    localStorage.setItem("authToken", token);
  } else {
    localStorage.removeItem("authToken");
  }
};

// Get token from localStorage
export const getAuthToken = () => {
  return localStorage.getItem("authToken");
};

// Check if user is authenticated
export const isAuthenticated = () => {
  return !!getAuthToken();
};

// Register a new user
export const register = async (userData) => {
  try {
    const data = await authApi.register({
      email: userData.email,
      password: userData.password,
    });

    // Auto-login after successful registration
    if (data) {
      toast.success('Registration successful! Logging you in...');
      const loginResponse = await login({
        email: userData.email,
        password: userData.password,
      });
      return loginResponse;
    }

    return data;
  } catch (error) {
    console.error("Registration error:", error);
    toast.error(error.message || 'Registration failed. Please try again.');
    throw error;
  }
};

// Login user
export const login = async (credentials) => {
  try {
    const data = await authApi.login(credentials);

    // Store the token in localStorage
    if (data.token) {
      setAuthToken(data.token);
      toast.success('Login successful!');
    }

    return data;
  } catch (error) {
    console.error("Login error:", error);
    toast.error(error.message || 'Login failed. Please check your credentials.');
    throw error;
  }
};

// Logout user
export const logout = () => {
  // Remove token from localStorage
  setAuthToken(null);
  toast.info('You have been logged out.');
  // Redirect to login page
  window.location.href = "/login";
};

// Get current user (if needed in the future)
export const getCurrentUser = () => {
  const token = getAuthToken();
  if (!token) return null;

  try {
    // Decode the token to get user info
    // Note: This doesn't verify the token's signature
    const base64Url = token.split(".")[1];
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split("")
        .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
        .join("")
    );

    return JSON.parse(jsonPayload);
  } catch (error) {
    console.error("Error getting current user:", error);
    return null;
  }
};
