import React, { useState } from "react";

export default function Registration() {
  const [fullname, setFullname] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const res = await fetch("http://localhost:5000/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fullname,
          username,
          email,
          password,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        setMessage("✅ Registration successful!");

        // 🔥 store session
        localStorage.setItem("userId", data.userId);
        localStorage.setItem("username", data.username);

        // redirect to home
        setTimeout(() => {
          window.location.href = "/login";
        }, 1000);

        // clear form
        setFullname("");
        setUsername("");
        setEmail("");
        setPassword("");
      } else {
        setMessage("❌ " + (data.error || "Registration failed"));
      }
    } catch (err) {
      console.log(err);
      setMessage("❌ Server not responding");
    }

    setLoading(false);
  };

  return (
    <>
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
          font-family: Arial, sans-serif;
        }

        body {
          background: linear-gradient(135deg, #165ca3, #142953);
        }

        .container {
          width: 100vw;
          height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .box {
          background: white;
          padding: 40px;
          width: 340px;
          border-radius: 12px;
          box-shadow: 0 10px 25px rgba(0,0,0,0.2);
          text-align: center;
        }

        .title {
          font-size: 24px;
          margin-bottom: 20px;
          font-weight: bold;
        }

        input {
          width: 100%;
          padding: 10px;
          margin: 8px 0;
          border: 1px solid #ccc;
          border-radius: 8px;
        }

        button {
          width: 100%;
          padding: 10px;
          margin-top: 10px;
          border: none;
          border-radius: 8px;
          background-color: #165ca3;
          color: white;
          font-size: 16px;
          cursor: pointer;
        }

        button:hover {
          background-color: #153e80;
        }

        button:disabled {
          background: gray;
          cursor: not-allowed;
        }

        .message {
          margin-top: 15px;
          font-size: 14px;
        }
      `}</style>

      <div className="container">
        <div className="box">
          <div className="title">Register</div>

          <form onSubmit={handleRegister}>
            <input
              type="text"
              placeholder="Full Name"
              value={fullname}
              onChange={(e) => setFullname(e.target.value)}
              required
            />

            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />

            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button type="submit" disabled={loading}>
              {loading ? "Registering..." : "Register"}
            </button>
          </form>

          <div className="message">{message}</div>
        </div>
      </div>
    </>
  );
}