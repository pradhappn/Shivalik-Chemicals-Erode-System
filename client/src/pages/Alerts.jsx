import { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "../components/sidebar";
import Header from "../components/header";
import "../styles/main.css";

const Alerts = () => {
    const [alerts, setAlerts] = useState({ expiringSoon: [], alreadyExpired: [] });

    useEffect(() => {
        const fetchAlerts = async () => {
            try {
                const res = await axios.get("/api/report/alerts");
                setAlerts(res.data);
            } catch (err) {
                console.error("Error fetching alerts", err);
            }
        };
        fetchAlerts();
    }, []);

    const calculateDaysRemaining = (expiryDate) => {
        const now = new Date();
        const exp = new Date(expiryDate);
        const diffMs = exp - now;
        return Math.ceil(diffMs / (1000 * 60 * 60 * 24));
    };

    return (
        <div className="container">
            <Sidebar />

            <div className="main">
                <Header title="60-Day Cylinder Expiry Alerts" />

                <div className="card" style={{ borderLeft: "5px solid red", marginBottom: "20px" }}>
                    <h3 style={{ color: "red" }}>Already Expired Cylinders (Requires Immediate Action)</h3>
                    <div className="table">
                        <table>
                            <thead>
                                <tr>
                                    <th>Cylinder ID</th>
                                    <th>Current Holder</th>
                                    <th>Supplier Source</th>
                                    <th>Expiry Date</th>
                                    <th>Days Past</th>
                                </tr>
                            </thead>
                            <tbody>
                                {alerts.alreadyExpired.length === 0 ? (
                                    <tr><td colSpan="5">No expired cylinders</td></tr>
                                ) : (
                                    alerts.alreadyExpired.map(c => (
                                        <tr key={c._id}>
                                            <td>{c.cylinderId}</td>
                                            <td>{c.holder}</td>
                                            <td>{c.party?.name || "N/A"}</td>
                                            <td>{new Date(c.expiryDate).toLocaleDateString()}</td>
                                            <td style={{ color: "red", fontWeight: "bold" }}>{Math.abs(calculateDaysRemaining(c.expiryDate))} days ago</td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="card" style={{ borderLeft: "5px solid orange" }}>
                    <h3 style={{ color: "orange" }}>Expiring within 60 Days</h3>
                    <div className="table">
                        <table>
                            <thead>
                                <tr>
                                    <th>Cylinder ID</th>
                                    <th>Current Holder</th>
                                    <th>Supplier Source</th>
                                    <th>Expiry Date</th>
                                    <th>Days Remaining</th>
                                </tr>
                            </thead>
                            <tbody>
                                {alerts.expiringSoon.length === 0 ? (
                                    <tr><td colSpan="5">No cylinders expiring soon</td></tr>
                                ) : (
                                    alerts.expiringSoon.map(c => (
                                        <tr key={c._id}>
                                            <td>{c.cylinderId}</td>
                                            <td>{c.holder}</td>
                                            <td>{c.party?.name || "N/A"}</td>
                                            <td>{new Date(c.expiryDate).toLocaleDateString()}</td>
                                            <td style={{ color: "orange", fontWeight: "bold" }}>{calculateDaysRemaining(c.expiryDate)} days left</td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Alerts;
