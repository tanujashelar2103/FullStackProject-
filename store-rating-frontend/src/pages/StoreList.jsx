import React, { useEffect, useState } from "react";
import api from "../api/api";

const StoreList = () => {
  const [stores, setStores] = useState([]);

  useEffect(() => {
    const fetchStores = async () => {
      try {
        const res = await api.get("/admin/users"); // example endpoint for all users/stores
        setStores(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchStores();
  }, []);

  return (
    <div>
      <h2>Store List</h2>
      {stores.map(store => (
        <div key={store.id}>
          <p>{store.name}</p>
        </div>
      ))}
    </div>
  );
};

export default StoreList;
