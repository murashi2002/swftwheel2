import React, { useEffect } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:30004/api';

export default function Reports({ reservations, onDataChange }) {
    useEffect(() => {
        onDataChange();
    }, []);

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

    return (
        <section>
            <h2>📄 Reports</h2>
            <div className="report-container">
                <button onClick={exportToCSV} className="export-btn">📥 Export to CSV</button>
                <button onClick={() => window.print()} className="print-btn">🖨 Print Report</button>
            </div>

            <table className="data-table report-table">
                <thead>
                    <tr>
                        <th>Customer</th>
                        <th>National ID</th>
                        <th>Phone</th>
                        <th>Vehicle</th>
                        <th>Brand</th>
                        <th>Model</th>
                        <th>Year</th>
                        <th>Type</th>
                        <th>Res. Date</th>
                        <th>Rental Start</th>
                        <th>Rental End</th>
                        <th>Res. Status</th>
                        <th>Rental Date</th>
                        <th>Return Date</th>
                        <th>Fee</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
                    {reservations.map((res) => (
                        <tr key={res.ReservationID}>
                            <td>{res.FullName}</td>
                            <td>{res.NationalID}</td>
                            <td>{res.Phone}</td>
                            <td>{res.PlateNumber}</td>
                            <td>{res.Brand}</td>
                            <td>{res.Model}</td>
                            <td>{res.Year}</td>
                            <td>{res.VehicleType}</td>
                            <td>{res.ReservationDate}</td>
                            <td>{res.StartDate}</td>
                            <td>{res.EndDate}</td>
                            <td>{res.ReservationStatus}</td>
                            <td>{res.RentalDate}</td>
                            <td>{res.ReturnDate}</td>
                            <td>{res.RentalFee}</td>
                            <td>{res.RentalStatus}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </section>
    );
}
