import { toast } from "react-toastify";

const API_BASE_URL = "http://localhost:5000/api";

// Helper function to handle API responses
const handleResponse = async (response) => {
  const data = await response.json();

  if (!response.ok) {
    // If there's an error message in the response, use it
    const error = data.error || data.message || "Something went wrong";
    const errorMessage = Array.isArray(error) ? error[0].msg : error;
    toast.error(errorMessage);
    throw new Error(errorMessage);
  }

  // Show success message if response has a message
  if (data.message) {
    toast.success(data.message);
  }

  return data;
};

// Generic API request function
export const apiRequest = async (endpoint, options = {}) => {
  const token = localStorage.getItem("authToken");

  const headers = {
    "Content-Type": "application/json",
    ...options.headers,
  };

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
    });

    return await handleResponse(response);
  } catch (error) {
    if (!error.message.includes("Failed to fetch")) {
      toast.error(error.message || "An error occurred. Please try again.");
    } else {
      toast.error(
        "Unable to connect to the server. Please check your connection."
      );
    }
    throw error;
  }
};

// Auth API functions
export const authApi = {
  login: (credentials) =>
    apiRequest("/auth/login", {
      method: "POST",
      body: JSON.stringify(credentials),
    }),

  register: (userData) =>
    apiRequest("/auth/register", {
      method: "POST",
      body: JSON.stringify(userData),
    }),
};

// Tour API functions
// 😁😁😀😀
export const tourApi = {
  // Create a new tour booking
  createTour: async (bookingData) => {
    return apiRequest("/bookings", {
      method: "POST",
      body: JSON.stringify(bookingData),
    });
  },
  //crud operation 😁😁😀😀
  // Get all tours (public)
  getAllTours: () => apiRequest("/tours"),

  // Get a specific tour by ID (public)
  getTourById: (id) => apiRequest(`/tours/${id}`),

  // Update a tour (admin only)
  updateTour: (id, tourData) => {
    return apiRequest(`/tours/${id}`, {
      method: "PUT",
      body: JSON.stringify(tourData),
    });
  },

  // Delete a tour (admin only)
  deleteTour: (id) =>
    apiRequest(`/tours/${id}`, {
      method: "DELETE",
    }),

  // Get user's bookings
  getUserBookings: () => apiRequest("/bookings/user"),

  // Get booking by ID
  getBookingById: (id) => apiRequest(`/bookings/${id}`),

  // Cancel a booking
  cancelBooking: (id) =>
    apiRequest(`/bookings/${id}/cancel`, {
      method: "PATCH",
    }),
};
