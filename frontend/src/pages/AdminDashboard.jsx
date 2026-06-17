import { useEffect, useState } from "react";
import API from "../services/api";

export default function AdminDashboard() {
 const [data, setData] = useState({});

 useEffect(() => {
  load();
 }, []);

 const load = async () => {
  const res = await API.get("/admin/dashboard");
  setData(res.data);
 };

 return (
  <div>
   <h2>Admin Dashboard</h2>

   <p>Total Users: {data.totalUsers}</p>
   <p>Total Stores: {data.totalStores}</p>
   <p>Total Ratings: {data.totalRatings}</p>
  </div>
 );
}