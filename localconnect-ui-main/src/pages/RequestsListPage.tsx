import { useEffect, useState } from "react";
import axios from "axios";

export default function RequestsListPage() {
  const [requests, setRequests] = useState<any[]>([]);

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/requests");
      setRequests(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>All Requests</h2>

      {requests.map((req, index) => (
        <div key={index} style={{ border: "1px solid #ccc", margin: "10px", padding: "10px" }}>
          <h3>{req.service}</h3>
          <p><b>Name:</b> {req.userName}</p>
          <p><b>Location:</b> {req.location}</p>
          <p><b>Description:</b> {req.description}</p>
        </div>
      ))}
    </div>
  );
}