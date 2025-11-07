import { useState } from "react";
import "./App.css";

export default function App() {
  const [form, setForm] = useState({
    email: "",
    fullName: "",
    address: "",
    city: "",
    province: "",
    postalCode: "",
  });

  const [submitted, setSubmitted] = useState(null);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(form);
  }

  return (
    <div className="container">
      <h1>Lab Week 10 – Data Entry Form</h1>

      {/* Part I: Data entry form */}
      <form className="card" onSubmit={handleSubmit}>
        <div className="row">
          <label>Email</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
            placeholder="name@example.com"
          />
        </div>

        <div className="row">
          <label>Full Name</label>
          <input
            type="text"
            name="fullName"
            value={form.fullName}
            onChange={handleChange}
            required
            placeholder="First Last"
          />
        </div>

        <div className="row">
          <label>Address</label>
          <input
            type="text"
            name="address"
            value={form.address}
            onChange={handleChange}
            required
            placeholder="160 Kendal Ave"
          />
        </div>

        <div className="row two">
          <div>
            <label>City</label>
            <input
              type="text"
              name="city"
              value={form.city}
              onChange={handleChange}
              required
              placeholder="Toronto"
            />
          </div>

          <div>
            <label>Province</label>
            <select
              name="province"
              value={form.province}
              onChange={handleChange}
              required
            >
              <option value="">Select…</option>
              <option>Ontario</option>
              <option>Quebec</option>
              <option>British Columbia</option>
              <option>Alberta</option>
              <option>Manitoba</option>
              <option>Saskatchewan</option>
              <option>Nova Scotia</option>
              <option>New Brunswick</option>
              <option>Prince Edward Island</option>
              <option>Newfoundland and Labrador</option>
              <option>Nunavut</option>
              <option>Northwest Territories</option>
              <option>Yukon</option>
            </select>
          </div>
        </div>

        <div className="row">
          <label>Postal Code</label>
          <input
            type="text"
            name="postalCode"
            value={form.postalCode}
            onChange={handleChange}
            required
            placeholder="M5R 1M3"
          />
        </div>

        <button type="submit">Submit</button>
      </form>

      {/* Part II: Display submitted data */}
      {submitted && (
        <div className="output card">
          <h2>Submitted Details</h2>
          <p><strong>Email:</strong><br />{submitted.email}</p>
          <p><strong>Full Name:</strong><br />{submitted.fullName}</p>
          <p><strong>Address:</strong><br />{submitted.address}</p>
          <p><strong>City:</strong><br />{submitted.city}</p>
          <p><strong>Province:</strong><br />{submitted.province}</p>
          <p><strong>Postal Code:</strong><br />{submitted.postalCode}</p>
        </div>
      )}
    </div>
  );
}
