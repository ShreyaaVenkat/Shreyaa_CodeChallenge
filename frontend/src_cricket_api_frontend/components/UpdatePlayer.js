import React, { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate, useParams } from "react-router-dom";

function UpdatePlayer() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [form, setForm] = useState({
        playerName: "",
        jerseyNumber: "",
        role: ""
    });

    const [error, setError] = useState("");

    useEffect(() => {
        API.get(`/players/${id}`)
        .then(res => setForm(res.data))
        .catch(() => setError("Player not found"));
    }, [id]);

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

        API.put(`/players/${id}`, form)
        .then(() => navigate("/"))
        .catch(() => setError("Update failed"));
    };

    return (
        <div className="container mt-4">
            <h2>Update Player</h2>

            {error && <p className="text-danger">{error}</p>}

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    name="playerName"
                    value={form.playerName}
                    className="form-control mb-2"
                    onChange={handleChange}
                />

                <input
                    type="number"
                    name="jerseyNumber"
                    value={form.jerseyNumber}
                    className="form-control mb-2"
                    onChange={handleChange}
                />

                <input
                    type="text"
                    name="role"
                    value={form.role}
                    className="form-control mb-2"
                    onChange={handleChange}
                />

                <button className="btn btn-warning mt-2">
                    Update Player
                </button>
            </form>
        </div>
    );
}

export default UpdatePlayer;