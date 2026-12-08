import React from "react";

const Card = ({ title, value, onClick, active }) => {
    return (
        <div
            className={`card ${onClick ? "clickable-card" : ""} ${active ? "active-card" : ""}`}
            onClick={onClick}
        >
            <h3>{title}</h3>
            <p>{value}</p>
        </div>
    );
};

export default Card;
