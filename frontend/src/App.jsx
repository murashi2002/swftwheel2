import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Customers from './pages/Customers';
import Vehicles from './pages/Vehicles';
import Reservations from './pages/Reservations';
import Reports from './pages/Reports';

const API_URL = 'http://localhost:30004/api';

export default function App() {
    const [authenticated, setAuthenticated] = useState(false);
    const [user, setUser] = useState(null);
    const [currentPage, setCurrentPage] = useState('dashboard');
    const [formData, setFormData] = useState({});
    const [editId, setEditId] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [stats, setStats] = useState({});

    // Entity Lists
    const [customers, setCustomers] = useState([]);
    const [vehicles, setVehicles] = useState([]);
    const [reservations, setReservations] = useState([]);

    // Check Session on Mount

    useEffect(() => {
        checkSession();
    }, []);

    const checkSession = async () => {
        try {
            const response = await axios.get(`${API_URL}/session`, { withCredentials: true });
            if (response.data.authenticated) {
                setAuthenticated(true);
                setUser(response.data.user);
                fetchDashboardStats();
            }
        } catch (error) {
            console.error('Session check failed:', error);
        }
    };

    // ===== AUTHENTICATION =====

    const handleLogin = async (user) => {
        setUser(user);
        setAuthenticated(true);
        setCurrentPage('dashboard');
        fetchDashboardStats();
    };

    const handleLogout = async () => {
        try {
            await axios.post(`${API_URL}/logout`, {}, { withCredentials: true });
            setAuthenticated(false);
            setUser(null);
            setCurrentPage('dashboard');
            setFormData({});
        } catch (error) {
            console.error('Logout failed:', error);
        }
    };

    // ===== FETCH DATA =====

    const fetchDashboardStats = async () => {
        try {
            const response = await axios.get(`${API_URL}/dashboard/stats`, { withCredentials: true });
            setStats(response.data);
        } catch (error) {
            console.error('Error fetching stats:', error);
        }
    };

    const fetchCustomers = async () => {
        try {
            const response = await axios.get(`${API_URL}/customers`, { withCredentials: true });
            setCustomers(response.data);
        } catch (error) {
            console.error('Error fetching customers:', error);
        }
    };

    const fetchVehicles = async () => {
        try {
            const response = await axios.get(`${API_URL}/vehicles`, { withCredentials: true });
            setVehicles(response.data);
        } catch (error) {
            console.error('Error fetching vehicles:', error);
        }
    };

    const fetchReservations = async () => {
        try {
            const response = await axios.get(`${API_URL}/reservations`, { withCredentials: true });
            setReservations(response.data);
        } catch (error) {
            console.error('Error fetching reservations:', error);
        }
    };

    const handlePageChange = (page) => {
        setCurrentPage(page);
        setEditId(null);
        setFormData({});
        setSearchQuery('');

        if (page === 'customers') fetchCustomers();
        if (page === 'vehicles') fetchVehicles();
        if (page === 'reservations') fetchReservations();
        if (page === 'reports') fetchReservations();
    };

    // ===== CUSTOMER OPERATIONS =====

    const handleAddCustomer = async (e) => {
        e.preventDefault();
        try {
            if (editId) {
                await axios.put(`${API_URL}/customers/${editId}`, formData, { withCredentials: true });
                alert('Customer updated successfully');
            } else {
                await axios.post(`${API_URL}/customers`, formData, { withCredentials: true });
                alert('Customer created successfully');
            }
            setFormData({});
            setEditId(null);
            fetchCustomers();
        } catch (error) {
            alert('Error: ' + (error.response?.data?.message || error.message));
        }
    };

    const handleEditCustomer = (customer) => {
        setFormData(customer);
        setEditId(customer.CustomerID);
        window.scrollTo(0, 0);
    };

    const handleDeleteCustomer = async (id) => {
        if (confirm('Are you sure?')) {
            try {
                await axios.delete(`${API_URL}/customers/${id}`, { withCredentials: true });
                alert('Customer deleted successfully');
                fetchCustomers();
            } catch (error) {
                alert('Error: ' + error.message);
            }
        }
    };

    const handleSearchCustomers = async () => {
        if (!searchQuery.trim()) {
            fetchCustomers();
            return;
        }
        try {
            const response = await axios.get(`${API_URL}/customers/search/${searchQuery}`, { withCredentials: true });
            setCustomers(response.data);
        } catch (error) {
            console.error('Search failed:', error);
        }
    };

    // ===== VEHICLE OPERATIONS =====

    const handleAddVehicle = async (e) => {
        e.preventDefault();
        try {
            if (editId) {
                await axios.put(`${API_URL}/vehicles/${editId}`, formData, { withCredentials: true });
                alert('Vehicle updated successfully');
            } else {
                await axios.post(`${API_URL}/vehicles`, formData, { withCredentials: true });
                alert('Vehicle created successfully');
            }
            setFormData({});
            setEditId(null);
            fetchVehicles();
        } catch (error) {
            alert('Error: ' + (error.response?.data?.message || error.message));
        }
    };

    const handleEditVehicle = (vehicle) => {
        setFormData(vehicle);
        setEditId(vehicle.VehicleID);
        window.scrollTo(0, 0);
    };

    const handleDeleteVehicle = async (id) => {
        if (confirm('Are you sure?')) {
            try {
                await axios.delete(`${API_URL}/vehicles/${id}`, { withCredentials: true });
                alert('Vehicle deleted successfully');
                fetchVehicles();
            } catch (error) {
                alert('Error: ' + error.message);
            }
        }
    };

    const handleSearchVehicles = async () => {
        if (!searchQuery.trim()) {
            fetchVehicles();
            return;
        }
        try {
            const response = await axios.get(`${API_URL}/vehicles/search/${searchQuery}`, { withCredentials: true });
            setVehicles(response.data);
        } catch (error) {
            console.error('Search failed:', error);
        }
    };

    // ===== RESERVATION OPERATIONS =====

    const handleAddReservation = async (e) => {
        e.preventDefault();
        try {
            if (editId) {
                await axios.put(`${API_URL}/reservations/${editId}`, formData, { withCredentials: true });
                alert('Reservation updated successfully');
            } else {
                await axios.post(`${API_URL}/reservations`, formData, { withCredentials: true });
                alert('Reservation created successfully');
            }
            setFormData({});
            setEditId(null);
            fetchReservations();
        } catch (error) {
            alert('Error: ' + (error.response?.data?.message || error.message));
        }
    };

    const handleEditReservation = (reservation) => {
        setFormData(reservation);
        setEditId(reservation.ReservationID);
        window.scrollTo(0, 0);
    };

    const handleDeleteReservation = async (id) => {
        if (confirm('Are you sure?')) {
            try {
                await axios.delete(`${API_URL}/reservations/${id}`, { withCredentials: true });
                alert('Reservation deleted successfully');
                fetchReservations();
            } catch (error) {
                alert('Error: ' + error.message);
            }
        }
    };

    const handleSearchReservations = async () => {
        if (!searchQuery.trim()) {
            fetchReservations();
            return;
        }
        try {
            const response = await axios.get(`${API_URL}/reservations/search/${searchQuery}`, { withCredentials: true });
            setReservations(response.data);
        } catch (error) {
            console.error('Search failed:', error);
        }
    };

    // ===== REPORT =====

    const exportToCSV = async () => {
        try {
            const response = await axios.get(`${API_URL}/reports/export/csv`, {
                withCredentials: true,
                responseType: 'blob'
            });
            const url = window.URL.createObjectURL(new Blob([response.data]));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', 'VRS_Report.csv');
            document.body.appendChild(link);
            link.click();
            link.parentElement.removeChild(link);
        } catch (error) {
            alert('Error exporting report');
        }
    };

    // LOGIN PAGE
    if (!authenticated) {
        return <Login onLoginSuccess={handleLogin} />;
    }

    // MAIN APP

    return (
        <div className="app">
            <nav className="navbar">
                <div className="navbar-left">
                    <h1>🚗 VRS System</h1>
                </div>
                <div className="navbar-right">
                    <span>{user?.username} ({user?.role})</span>
                    <button onClick={handleLogout} className="logout-btn">Logout</button>
                </div>
            </nav>

            <div className="container">
                <aside className="sidebar">
                    <ul>
                        <li><a href="#" onClick={() => handlePageChange('dashboard')} className={currentPage === 'dashboard' ? 'active' : ''}>📊 Dashboard</a></li>
                        <li><a href="#" onClick={() => handlePageChange('customers')} className={currentPage === 'customers' ? 'active' : ''}>👥 Customers</a></li>
                        <li><a href="#" onClick={() => handlePageChange('vehicles')} className={currentPage === 'vehicles' ? 'active' : ''}>🚙 Vehicles</a></li>
                        <li><a href="#" onClick={() => handlePageChange('reservations')} className={currentPage === 'reservations' ? 'active' : ''}>📅 Reservations</a></li>
                        <li><a href="#" onClick={() => handlePageChange('reports')} className={currentPage === 'reports' ? 'active' : ''}>📄 Reports</a></li>
                    </ul>
                </aside>

                <main className="content">
                    {currentPage === 'dashboard' && (
                        <Dashboard
                            stats={stats}
                            onStatsUpdate={fetchDashboardStats}
                        />
                    )}

                    {currentPage === 'customers' && (
                        <Customers
                            customers={customers}
                            formData={formData}
                            editId={editId}
                            searchQuery={searchQuery}
                            onDataChange={fetchCustomers}
                            onFormChange={setFormData}
                            onEdit={handleEditCustomer}
                            onDelete={handleDeleteCustomer}
                            onSearch={setSearchQuery}
                            onClear={() => { setSearchQuery(''); fetchCustomers(); }}
                        />
                    )}

                    {currentPage === 'vehicles' && (
                        <Vehicles
                            vehicles={vehicles}
                            formData={formData}
                            editId={editId}
                            searchQuery={searchQuery}
                            onDataChange={fetchVehicles}
                            onFormChange={setFormData}
                            onEdit={handleEditVehicle}
                            onDelete={handleDeleteVehicle}
                            onSearch={setSearchQuery}
                            onClear={() => { setSearchQuery(''); fetchVehicles(); }}
                        />
                    )}

                    {currentPage === 'reservations' && (
                        <Reservations
                            reservations={reservations}
                            formData={formData}
                            editId={editId}
                            searchQuery={searchQuery}
                            onDataChange={fetchReservations}
                            onFormChange={setFormData}
                            onEdit={handleEditReservation}
                            onDelete={handleDeleteReservation}
                            onSearch={setSearchQuery}
                            onClear={() => { setSearchQuery(''); fetchReservations(); }}
                        />
                    )}

                    {currentPage === 'reports' && (
                        <Reports
                            reservations={reservations}
                            onDataChange={fetchReservations}
                        />
                    )}
                </main>
            </div>
        </div>
    );
}
