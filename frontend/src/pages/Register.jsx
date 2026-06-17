import { useState } from "react";
import API from "../services/api";

export default function Register() {
 const [form, setForm] = useState({});

 const register = async () => {
  await API.post("/auth/register", form);
  alert("Registered Successfully");
 };

 return (
  <div>
   <h2>Register</h2>

   <input placeholder="Name"
    onChange={e => setForm({...form, name: e.target.value})} />

   <input placeholder="Email"
    onChange={e => setForm({...form, email: e.target.value})} />

   <input placeholder="Password"
    onChange={e => setForm({...form, password: e.target.value})} />

   <input placeholder="Address"
    onChange={e => setForm({...form, address: e.target.value})} />

   <button onClick={register}>Register</button>
  </div>
 );
}