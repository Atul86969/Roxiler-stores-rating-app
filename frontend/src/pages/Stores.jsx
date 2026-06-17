import { useEffect, useState } from "react";
import API from "../services/api";

export default function Stores() {
 const [stores, setStores] = useState([]);

 useEffect(() => {
  loadStores();
 }, []);

 const loadStores = async () => {
  const res = await API.get("/stores");
  setStores(res.data);
 };

 const rate = async (storeId, rating) => {
  await API.post("/ratings", {
   storeId,
   rating
  });

  alert("Rated!");
  loadStores();
 };

 return (
  <div>
   <h2>Stores</h2>

   {stores.map(s => (
    <div key={s.id}>
     <h3>{s.name}</h3>
     <p>{s.address}</p>
     <p>Avg Rating: {s.averageRating}</p>

     <select onChange={(e) => rate(s.id, e.target.value)}>
      <option>Rate</option>
      <option value="1">1</option>
      <option value="2">2</option>
      <option value="3">3</option>
      <option value="4">4</option>
      <option value="5">5</option>
     </select>
    </div>
   ))}
  </div>
 );
}