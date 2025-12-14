import React, { useState } from "react";
import axios from "axios";

const Reservation = () => {
  // ------------------------------
  // FORM STATE (for each input)
  // ------------------------------
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);

  // ------------------------------
  // SUBMIT HANDLER
  // ------------------------------
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = { firstName, lastName, email, date, time, phone };

    try {
      const response = await axios.post(
        "http://localhost:5000/api/v1/reservation/send",
        formData
      );

      alert(response.data.message);

      // Reset the form
      setFirstName("");
      setLastName("");
      setEmail("");
      setDate("");
      setTime("");
      setPhone("");
    } catch (error) {
      console.error("Error sending reservation:", error);
      if (error.response) {
        alert(error.response.data.message);
      } else {
        alert("Failed to send reservation. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  // ------------------------------
  // COMPONENT UI
  // ------------------------------
  return (
    <section className="reservation-section">
      <div className="container">
        <h2>Make a Reservation</h2>
        <p>For Further Questions, Please Call</p>

        <form onSubmit={handleSubmit} className="reservation-form">
          <div className="input-row">
            <input
              type="text"
              placeholder="First Name"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              required
            />
            <input
              type="text"
              placeholder="Last Name"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              required
            />
          </div>

          <div className="input-row">
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />
            <input
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              required
            />
          </div>

          <div className="input-row">
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              type="tel"
              placeholder="Phone Number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
          </div>

          <button type="submit" disabled={loading}>
            {loading ? "Submitting..." : "Reserve Now"}
          </button>
        </form>
      </div>
    </section>
  );
};

export default Reservation;
