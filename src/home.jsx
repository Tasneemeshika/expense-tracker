import React, { useEffect, useState } from "react";

export default function Home() {
  const userId = localStorage.getItem("userId");

  // ✅ FIX: initialize username directly from localStorage
  const [username] = useState(
    () => localStorage.getItem("username") || "User"
  );

  const [income, setIncome] = useState(0);
  const [expense, setExpense] = useState(0);
  const [loading, setLoading] = useState(true);

  const saving = income - expense;

  // ----------------------
  // LOAD DATA
  // ----------------------
  useEffect(() => {
    if (!userId) return;

    fetch(`http://localhost:5000/finance/${userId}`)
      .then((res) => res.json())
      .then((data) => {
        setIncome(data.income || 0);
        setExpense(data.expense || 0);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  }, [userId]);

  // ----------------------
  // UPDATE DATA
  // ----------------------
  const handleUpdate = async () => {
    await fetch(`http://localhost:5000/finance/${userId}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        income,
        expense,
      }),
    });

    alert("Updated successfully");
  };

  // ----------------------
  // LOGOUT
  // ----------------------
  const handleLogout = () => {
    localStorage.removeItem("userId");
    localStorage.removeItem("username");

    window.location.href = "/";
  };

  const format = (v) => `৳ ${Number(v).toLocaleString()}`;

  return (
    <>
      <style>{`
        body {
          margin: 0;
          font-family: Arial;
          background: #a6b4ce;
        }

        .navbar {
          background: #060f27;
          color: white;
          padding: 15px 30px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .logout {
          background: red;
          border: none;
          padding: 8px 12px;
          color: white;
          cursor: pointer;
          border-radius: 6px;
        }

        .dashboard {
          padding: 40px;
        }

        .cards {
          display: flex;
          gap: 20px;
          flex-wrap: wrap;
        }

        .card {
          flex: 1;
          min-width: 200px;
          padding: 20px;
          border-radius: 12px;
          color: white;
          font-size: 18px;
        }

        .income { background: green; }
        .expense { background: red; }
        .saving { background: blue; }

        .inputs {
          margin-top: 30px;
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
        }

        input {
          padding: 12px;
          border-radius: 8px;
          border: 1px solid #ccc;
          width: 200px;
          outline: none;
        }

        button {
          padding: 12px 18px;
          background: #060f27;
          color: white;
          border: none;
          cursor: pointer;
          border-radius: 8px;
        }

        button:hover {
          background: #101a3f;
        }

        .loading {
          font-size: 18px;
          margin-top: 20px;
        }
      `}</style>

      {/* NAVBAR */}
      <div className="navbar">
        <h3>MoneyTrack</h3>

        <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
          <h3>{username}</h3>

          <button className="logout" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>

      {/* DASHBOARD */}
      <div className="dashboard">
        {loading ? (
          <div className="loading">Loading data...</div>
        ) : (
          <>
            {/* CARDS */}
            <div className="cards">
              <div className="card income">
                Income: {format(income)}
              </div>

              <div className="card expense">
                Expense: {format(expense)}
              </div>

              <div className="card saving">
                Saving: {format(saving)}
              </div>
            </div>

            {/* INPUTS */}
            <div className="inputs">
              <input
                type="number"
                placeholder="Enter Income"
                value={income}
                onChange={(e) => setIncome(Number(e.target.value))}
              />

              <input
                type="number"
                placeholder="Enter Expense"
                value={expense}
                onChange={(e) => setExpense(Number(e.target.value))}
              />

              <button onClick={handleUpdate}>Update</button>
            </div>
          </>
        )}
      </div>
    </>
  );
}