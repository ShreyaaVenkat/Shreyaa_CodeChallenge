import React, { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function AddPlayer() {

    const navigate = useNavigate();

    const [form, setForm] = useState({
        playerName: "",
        jerseyNumber: "",
        role: ""
    });

    const [error, setError] = useState("");

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        
        if (!form.playerName || !form.jerseyNumber || !form.role) {
            setError("All fields are required");
            return;
        }

        if (form.jerseyNumber > 99) {
            setError("Jersey number must be less than 100");
            return;
        }

        const validRoles = ["Batsman", "Bowler", "Keeper", "All Rounder"];
        if (!validRoles.includes(form.role)) {
            setError("Role must be Batsman, Bowler, Keeper or All Rounder");
            return;
        }

        API.post("/players", form)
        .then(() => {
            navigate("/");
        })
        .catch(() => setError("Failed to add player"));
    };

    return (
        <div className="container mt-4">
            <h2>Add Player</h2>

            {error && <p className="text-danger">{error}</p>}

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    name="playerName"
                    placeholder="Enter Name"
                    className="form-control mb-2"
                    onChange={handleChange}
                />

                <input
                    type="number"
                    name="jerseyNumber"
                    placeholder="Enter Jersey Number"
                    className="form-control mb-2"
                    onChange={handleChange}
                />

                <input
                    type="text"
                    name="role"
                    placeholder="Enter Role"
                    className="form-control mb-2"
                    onChange={handleChange}
                />

                <button className="btn btn-success mt-2">
                    Add Player
                </button>
            </form>
        </div>
    );
}

export default AddPlayer;