// src/components/ProfileCard.jsx
import React from "react";

const ProfileCard = ({ name, title, imageUrl }) => {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: "10px",
        padding: "20px",
        width: "220px",
        textAlign: "center",
        boxShadow: "0 4px 8px rgba(0,0,0,0.08)",
        background: "#fff",
      }}
    >
      <img
        src={imageUrl}
        alt={name}
        style={{
          width: "100px",
          height: "100px",
          borderRadius: "50%",
          objectFit: "cover",
          marginBottom: "12px",
        }}
      />
      <h2 style={{ margin: "0 0 6px", fontSize: "18px" }}>{name}</h2>
      <p style={{ margin: 0, color: "#666" }}>{title}</p>
    </div>
  );
};

export default ProfileCard;
