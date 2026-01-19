import React, { useState, useEffect } from "react";
import api from "../api/api";

const OwnerDashboard = () => {
  const [avgRating, setAvgRating] = useState(0);
  const [ratings, setRatings] = useState([]);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await api.get("/owner/dashboard");
        setAvgRating(res.data.avgRating);
        setRatings(res.data.ratings);
      } catch (error) {
        console.error("Error fetching owner dashboard", error);
      }
    };
    fetchDashboard();
  }, []);

  return (
    <div className="owner-dashboard">
      <h1>Your Store Ratings</h1>
      <p>Average Rating: {avgRating}</p>
      <div>
        {ratings.map((rating) => (
          <div key={rating.id}>
            <p>User: {rating.User.name}</p>
            <p>Rating: {rating.rating}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OwnerDashboard;
