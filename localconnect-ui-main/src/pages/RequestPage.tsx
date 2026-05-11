import { useState } from "react";
import axios from "axios";

export default function RequestPage() {
  const [form, setForm] = useState({
    userName: "",
    service: "",
    description: "",
    location: "",
  });

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/requests", form);
      alert("Request submitted!");
    } catch (err) {
      console.log(err);
      alert("Error submitting request");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Request Service</h2>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Your Name"
          onChange={(e) => setForm({ ...form, userName: e.target.value })}
        /><br /><br />

        <input
          placeholder="Service"
          onChange={(e) => setForm({ ...form, service: e.target.value })}
        /><br /><br />

        <input
          placeholder="Location"
          onChange={(e) => setForm({ ...form, location: e.target.value })}
        /><br /><br />

        <textarea
          placeholder="Description"
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        /><br /><br />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}