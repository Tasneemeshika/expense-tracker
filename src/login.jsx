import React, { useState } from "react";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username,
          password,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        setMessage("✅ Login successful!");

        // ✅ FIX: store BOTH userId AND username
        localStorage.setItem("userId", data.userId);
        localStorage.setItem("username", data.username);

        // redirect
        setTimeout(() => {
          window.location.href = "/home";
        }, 800);
      } else {
        setMessage("❌ " + (data.error || "Login failed"));
      }
    } catch (err) {
      setMessage("❌ Server not responding");
    }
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
          background: linear-gradient(135deg, #1e3a8a, #0f172a);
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
          width: 320px;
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
          margin: 10px 0;
          border: 1px solid #ccc;
          border-radius: 8px;
        }

        button {
          width: 100%;
          padding: 10px;
          margin-top: 10px;
          border: none;
          border-radius: 8px;
          background-color: #1e3a8a;
          color: white;
          font-size: 16px;
          cursor: pointer;
        }

        button:hover {
          background-color: #162d6b;
        }

        .msg {
          margin-top: 15px;
          font-size: 14px;
        }
      `}</style>

      <div className="container">
        <div className="box">
          <div className="title">Login</div>

          <form onSubmit={handleLogin}>
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button type="submit">Login</button>
          </form>

          <div className="msg">{message}</div>
        </div>
      </div>
    </>
  );
}