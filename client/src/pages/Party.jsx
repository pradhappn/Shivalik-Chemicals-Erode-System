import Sidebar from "../components/sidebar";
import Header from "../components/header";
import "../styles/main.css";
import { useState, useEffect } from "react";
import axios from "axios";


const Party = () => {
    const [name, setName] = useState("");
    const [type, setType] = useState("SUPPLIER");
    const [parties, setParties] = useState([]);

    useEffect(() => {
        fetchParties();
    }, []);

    const fetchParties = async () => {
        try {
            const res = await axios.get("/api/party");
            setParties(res.data);
        } catch (error) {
            console.error("Error fetching parties:", error);
        }
    };

    const addParty = async () => {
        try {
            await axios.post("/api/party", {
                name,
                type
            });
            alert("Saved");
            setName(""); // Clear input
            fetchParties(); // Refresh list
        } catch (error) {
            console.error("Error saving party:", error);
            alert("Error saving party");
        }
    };

    return (
        <div className="container">
            <Sidebar />

            <div className="main">
                <Header title="Party Management" />

                <div className="card">
                    <h3>Add Party</h3>

                    <input
                        placeholder="Party Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />

                    <select value={type} onChange={(e) => setType(e.target.value)}>
                        <option value="SUPPLIER">Supplier</option>
                        <option value="CUSTOMER">Customer</option>
                    </select>

                    <button onClick={addParty}>Add Party</button>
                </div>
                <div className="table">
                    <table>
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Type</th>
                            </tr>
                        </thead>
                        <tbody>
                            {parties.map((p) => (
                                <tr key={p._id}>
                                    <td>{p.name}</td>
                                    <td>{p.type}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Party;
