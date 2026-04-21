import React from "react";
import { Link } from "react-router-dom";

export default function Main() {
  return (
    <>
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
          font-family: Arial, sans-serif;
        }

        body, html {
          width: 100%;
          height: 100%;
        }

        .container {
          width: 100vw;
          height: 100vh;
          background-color: #38669e;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
        }

        .box {
          background-color: white;
          padding: 50px 70px;
          border-radius: 15px;
          box-shadow: 0 10px 25px rgba(121, 133, 21, 0.2);
          text-align: center;
        }

        .title {
          font-size: 32px;
          font-weight: bold;
          color: #111827;
        }

        .buttons {
          margin-top: 25px;
          display: flex;
          gap: 15px;
        }

        .btn {
          padding: 10px 20px;
          border-radius: 8px;
          text-decoration: none;
          font-size: 16px;
          transition: 0.2s;
          display: inline-block;
        }

        .login {
          background-color: #fafafa;
          color: black;
          border: 2px solid white;
        }

        .login:hover {
          background-color: #8698cb;
        }

        .register {
          background-color: white;
          color: black;
          border: 2px solid white;
        }

        .register:hover {
          background-color: #8698cb;
        }
      `}</style>

      <div className="container">
        <div className="box">
          <div className="title">MoneyTrack</div>
        </div>

        <div className="buttons">
          <Link to="/login" className="btn login">
            Login
          </Link>

          <Link to="/registration" className="btn register">
            Register
          </Link>
        </div>
      </div>
    </>
  );
}