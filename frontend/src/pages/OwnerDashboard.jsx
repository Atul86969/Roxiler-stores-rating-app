import { useEffect, useState } from "react";
import API from "../services/api";

export default function OwnerDashboard() {
 const [data, setData] = useState({});

 useEffect(() => {
  load();
 }, []);

 const load = async () => {
  const res = await API.get("/owner/dashboard");
  setData(res.data);
 };

 return (
  <div>
   <h2>Owner Dashboard</h2>

   <p>Store: {data.store}</p>
   <p>Average Rating: {data.averageRating}</p>

   <h3>Users</h3>

   {data.users?.map((u, i) => (
    <div key={i}>
     {u.name} - {u.rating}
    </div>
   ))}
  </div>
 );
}