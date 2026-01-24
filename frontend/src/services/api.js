// API Service for ArtByPravish
// This file contains all API calls to the backend

const API_BASE_URL = 'http://localhost:8080/api';

// User API calls
export const userAPI = {
    // Register new user
    register: async (userData) => {
        try {
            const response = await fetch(`${API_BASE_URL}/users/register`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(userData),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Registration failed');
            }
            return data;
        } catch (error) {
            console.error('Error registering:', error);
            throw error;
        }
    },

    // Login user
    login: async (credentials) => {
        try {
            const response = await fetch(`${API_BASE_URL}/users/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(credentials),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Login failed');
            }
            return data;
        } catch (error) {
            console.error('Error logging in:', error);
            throw error;
        }
    }
};

// Cart API calls
export const cartAPI = {
    getCart: async (userId) => {
        const response = await fetch(`${API_BASE_URL}/cart/${userId}`);
        return await response.json();
    },
    addToCart: async (userId, productId) => {
        const response = await fetch(`${API_BASE_URL}/cart/add`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ userId, productId })
        });
        return await response.json();
    },
    removeFromCart: async (id) => {
        await fetch(`${API_BASE_URL}/cart/${id}`, { method: 'DELETE' });
    }
};

// Wishlist API calls
export const wishlistAPI = {
    getWishlist: async (userId) => {
        const response = await fetch(`${API_BASE_URL}/wishlist/${userId}`);
        return await response.json();
    },
    toggleWishlist: async (userId, productId) => {
        const response = await fetch(`${API_BASE_URL}/wishlist/toggle`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ userId, productId })
        });
        return await response.json();
    }
};

// Product API calls
export const productAPI = {
    // Get all products
    getAllProducts: async () => {
        try {
            const response = await fetch(`${API_BASE_URL}/products`);
            if (!response.ok) {
                throw new Error('Failed to fetch products');
            }
            return await response.json();
        } catch (error) {
            console.error('Error fetching products:', error);
            throw error;
        }
    },

    // Get product by ID
    getProductById: async (id) => {
        try {
            const response = await fetch(`${API_BASE_URL}/products/${id}`);
            if (!response.ok) {
                throw new Error(`Failed to fetch product ${id}`);
            }
            return await response.json();
        } catch (error) {
            console.error(`Error fetching product ${id}:`, error);
            throw error;
        }
    },

    // Get products by category
    getProductsByCategory: async (category) => {
        try {
            const response = await fetch(`${API_BASE_URL}/products/category/${category}`);
            if (!response.ok) {
                throw new Error(`Failed to fetch products for category ${category}`);
            }
            return await response.json();
        } catch (error) {
            console.error(`Error fetching products for category ${category}:`, error);
            throw error;
        }
    },

    // Create new product
    createProduct: async (productData) => {
        try {
            const response = await fetch(`${API_BASE_URL}/products`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(productData),
            });
            if (!response.ok) {
                throw new Error('Failed to create product');
            }
            return await response.json();
        } catch (error) {
            console.error('Error creating product:', error);
            throw error;
        }
    },

    // Update product
    updateProduct: async (id, productData) => {
        try {
            const response = await fetch(`${API_BASE_URL}/products/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(productData),
            });
            if (!response.ok) {
                throw new Error(`Failed to update product ${id}`);
            }
            return await response.json();
        } catch (error) {
            console.error(`Error updating product ${id}:`, error);
            throw error;
        }
    },

    // Delete product
    deleteProduct: async (id) => {
        try {
            const response = await fetch(`${API_BASE_URL}/products/${id}`, {
                method: 'DELETE',
            });
            if (!response.ok) {
                throw new Error(`Failed to delete product ${id}`);
            }
            return true;
        } catch (error) {
            console.error(`Error deleting product ${id}:`, error);
            throw error;
        }
    },
};

export default productAPI;
