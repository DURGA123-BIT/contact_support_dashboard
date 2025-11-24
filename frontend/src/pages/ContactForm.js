import { useState } from "react";
import client from "../api/axiosClient";

export default function ContactForm() {
  const [data, setData] = useState({ name: "", email: "", issueType: "", message: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await client.post("/contacts", data);
    alert("Message Sent!");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Contact Support</h2>
      <input placeholder="Name" onChange={(e) => setData({ ...data, name: e.target.value })} />
      <input placeholder="Email" onChange={(e) => setData({ ...data, email: e.target.value })} />
      <select onChange={(e) => setData({ ...data, issueType: e.target.value })}>
        <option>General</option>
        <option>Payment</option>
        <option>Technical</option>
      </select>
      <textarea placeholder="Describe issue..." onChange={(e) => setData({ ...data, message: e.target.value })} />
      <button type="submit">Submit</button>
    </form>
  );
}
