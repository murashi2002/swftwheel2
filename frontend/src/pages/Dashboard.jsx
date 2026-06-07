import React, { useEffect } from 'react';

export default function Dashboard({ stats, onStatsUpdate }) {
    useEffect(() => {
        onStatsUpdate();
    }, []);

    return (
        <section>
            <h2>📊 Dashboard</h2>
            <div className="stats-grid">
                <div className="stat-card">
                    <h3>{stats.totalCustomers || 0}</h3>
                    <p>Total Customers</p>
                </div>
                <div className="stat-card">
                    <h3>{stats.totalVehicles || 0}</h3>
                    <p>Total Vehicles</p>
                </div>
                <div className="stat-card">
                    <h3>{stats.totalReservations || 0}</h3>
                    <p>Total Reservations</p>
                </div>
                <div className="stat-card">
                    <h3>{stats.availableVehicles || 0}</h3>
                    <p>Available Vehicles</p>
                </div>
            </div>
            <div className="dashboard-welcome">
                <h3>Welcome to VRS System</h3>
                <p>Use the menu to manage customers, vehicles, and reservations.</p>
            </div>
        </section>
    );
}
