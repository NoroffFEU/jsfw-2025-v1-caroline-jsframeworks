"use client";

import { useState } from "react";

export default function ContactPage() {
  const [fullName, setFullName] = useState("");
  const [subject, setSubject] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const [errors, setErrors] = useState({
    fullName: "",
    subject: "",
    email: "",
    message: "",
  });

  const [successMessage, setSuccessMessage] = useState("");

  function validateEmail(value: string) {
    return /\S+@\S+\.\S+/.test(value);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const newErrors = {
      fullName: "",
      subject: "",
      email: "",
      message: "",
    };

    let valid = true;

    if (fullName.trim().length < 3) {
      newErrors.fullName = "Name must be at least 3 characters";
      valid = false;
    }

    if (subject.trim().length < 3) {
      newErrors.subject = "Subject must be at least 3 characters";
      valid = false;
    }

    if (!validateEmail(email)) {
      newErrors.email = "Invalid email";
      valid = false;
    }

    if (message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters";
      valid = false;
    }

    setErrors(newErrors);

    if (valid) {
      setSuccessMessage("Message sent successfully!");
      setFullName("");
      setSubject("");
      setEmail("");
      setMessage("");
    }
  }

  return (
    <main
      style={{
        maxWidth: "900px",
        margin: "0 auto",
        padding: "60px 20px",
        textAlign: "left",
      }}
    >
      <h1 style={{ marginBottom: "40px", textAlign: "center" }}>Contact Us</h1>

      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "20px",
          alignItems: "center",
        }}
      >
        <div style={{ width: "60%" }}>
          <label>Full Name</label>
          <input
            type='text'
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            style={{
              width: "100%",
              padding: "10px",
              borderRadius: "6px",
              border: "1px solid #ccc",
              marginTop: "6px",
            }}
          />
          {errors.fullName && (
            <p style={{ color: "red", marginTop: "4px" }}>{errors.fullName}</p>
          )}
        </div>

        <div style={{ width: "60%" }}>
          <label>Email</label>
          <input
            type='email'
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{
              width: "100%",
              padding: "10px",
              borderRadius: "6px",
              border: "1px solid #ccc",
              marginTop: "6px",
            }}
          />
          {errors.email && (
            <p style={{ color: "red", marginTop: "4px" }}>{errors.email}</p>
          )}
        </div>

        <div style={{ width: "60%" }}>
          <label>Subject</label>
          <input
            type='text'
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            style={{
              width: "100%",
              padding: "10px",
              borderRadius: "6px",
              border: "1px solid #ccc",
              marginTop: "6px",
            }}
          />
          {errors.subject && (
            <p style={{ color: "red", marginTop: "4px" }}>{errors.subject}</p>
          )}
        </div>

        <div style={{ width: "60%" }}>
          <label>Message</label>
          <textarea
            rows={6}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            style={{
              width: "100%",
              padding: "10px",
              borderRadius: "6px",
              border: "1px solid #ccc",
              marginTop: "6px",
            }}
          />
          {errors.message && (
            <p style={{ color: "red", marginTop: "4px" }}>{errors.message}</p>
          )}
        </div>

        <button
          type='submit'
          style={{
            backgroundColor: "#D9BEBF",
            color: "white",
            padding: "10px 18px",
            borderRadius: "6px",
            border: "none",
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          Send Message
        </button>

        {successMessage && <p style={{ color: "green" }}>{successMessage}</p>}
      </form>
    </main>
  );
}
