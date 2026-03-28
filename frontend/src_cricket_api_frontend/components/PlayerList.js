import React, { useEffect, useState } from "react";
import API from "../services/api";
import { Link } from "react-router-dom";

function PlayerList() {

    const [players, setPlayers] = useState([]);
    const [error, setError] = useState("");

    useEffect(() => {
        fetchPlayers();
    }, []);

    const fetchPlayers = () => {
        API.get("/players")
        .then(res => setPlayers(res.data))
        .catch(() => setError("Unable to fetch players"));
    };

    const deletePlayer = (id) => {
        API.delete(`/players/${id}`)
        .then(() => fetchPlayers())
        .catch(() => setError("Delete failed"));
    };

    return (
        <div className="container mt-4">
            <h1 className="text-center">Cricket Management System</h1>
            <h2>Players List</h2>

            {error && <p className="text-danger">{error}</p>}

            <Link to="/add" className="btn btn-primary mb-3">Add Player</Link>

            <table className="table table-bordered table-hover">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Jersey</th>
                        <th>Role</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {players.map(p => (
                        <tr key={p.playerId}>
                            <td>{p.playerId}</td>
                            <td>{p.playerName}</td>
                            <td>{p.jerseyNumber}</td>
                            <td>{p.role}</td>
                            <td>
                                <Link to={`/update/${p.playerId}`} className="btn btn-warning btn-sm">
                                    Edit
                                </Link>
                                <button 
                                    onClick={() => deletePlayer(p.playerId)} 
                                    className="btn btn-danger btn-sm ms-2">
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>

            </table>
        </div>
    );
}

export default PlayerList;