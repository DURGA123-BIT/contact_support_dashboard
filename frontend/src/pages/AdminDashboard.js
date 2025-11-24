import { useEffect, useState } from "react";
import client from "../api/axiosClient";

export default function AdminDashboard() {
  const [messages, setMessages] = useState([]);

  const loadData = async () => {
    const res = await client.get("/contacts");
    setMessages(res.data);
  };

  const resolve = async (id) => {
    await client.patch(`/contacts/${id}`);
    loadData();
  };

  const remove = async (id) => {
    await client.delete(`/contacts/${id}`);
    loadData();
  };

  useEffect(() => { loadData(); }, []);

  return (
    <div>
      <h2>Admin Dashboard</h2>
      <table border="1" width="100%">
        <thead>
          <tr>
            <th>Name</th><th>Email</th><th>Issue</th><th>Message</th><th>Status</th><th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {messages.map((msg) => (
            <tr key={msg._id} style={{ background: msg.resolved ? "#d9ffd9" : "#ffd9d9" }}>
              <td>{msg.name}</td>
              <td>{msg.email}</td>
              <td>{msg.issueType}</td>
              <td>{msg.message}</td>
              <td>{msg.resolved ? "Resolved" : "Pending"}</td>
              <td>
                {!msg.resolved && <button onClick={() => resolve(msg._id)}>Resolve</button>}
                <button onClick={() => remove(msg._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>

      </table>
    </div>
  );
}
