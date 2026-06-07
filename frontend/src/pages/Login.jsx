import React, { useState } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:30004/api';

export default function Login({ onLoginSuccess }) {
    const [formData, setFormData] = useState({});

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post(`${API_URL}/login`, {
                username: formData.username,
                password: formData.password
            }, { withCredentials: true });

            onLoginSuccess(response.data.user);
            setFormData({});
        } catch (error) {
            alert('Login failed: ' + (error.response?.data?.message || error.message));
        }
    };

    return (
        <div className="login-container">
            <div className="login-box">
                <h1>🚗 VRS Login</h1>
                <p>Vehicle Rental & Reservation System</p>
                <form onSubmit={handleLogin}>
                    <input
                        type="text"
                        placeholder="Username"
                        value={formData.username || ''}
                        onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                        required
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        value={formData.password || ''}
                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                        required
                    />
                    <button type="submit">Login</button>
                </form>
                <p className="demo-creds">Demo: admin / admin123</p>
            </div>
        </div>
    );
}
