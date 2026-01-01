import { useState } from "react";

const Login = () => {
  const [data, setData] = useState({ email: "", password: "" });
  const [msg, setMsg] = useState("");

  const handleChange = (e) =>
    setData({ ...data, [e.target.name]: e.target.value });

  const handleLogin = () => {
    if (!data.email || !data.password || data.password.length < 6) {
      setMsg("Fill email & password (6+ characters)");
      return;
    }
    setMsg(`Welcome back ${data.email.split("@")[0]}! Logged in successfully`);
  };

  const isSuccess = msg.includes("Welcome");

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background:
          "linear-gradient(135deg, #8b5cf6 0%, #a855f7 50%, #c084fc 100%)",
        padding: "20px",
        fontFamily: "Segoe UI, sans-serif",
        boxSizing: "border-box",
      }}
    >
      {/* CARD */}
      <div
        style={{
          width: "380px",
          maxWidth: "100%",
          background: "#ffffff",
          borderRadius: "26px",
          padding: "32px 30px",
          boxShadow: "0 14px 35px rgba(0,0,0,0.18)",
          boxSizing: "border-box",
        }}
      >
        {/* ICON */}
        <div
          style={{
            width: "54px",
            height: "54px",
            margin: "0 auto 18px",
            borderRadius: "16px",
            background: "linear-gradient(135deg, #8b5cf6, #a855f7)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#fff",
            fontSize: "24px",
            boxSizing: "border-box",
          }}
        >
          🔐
        </div>

        {/* TITLE */}
        <h2
          style={{
            textAlign: "center",
            marginBottom: "26px",
            fontSize: "23px",
            color: "#1f2937",
            fontWeight: "700",
          }}
        >
          Welcome Back
        </h2>

        {/* EMAIL */}
        <div style={{ marginBottom: "20px", boxSizing: "border-box" }}>
          <label
            style={{
              display: "block",
              marginBottom: "8px",
              fontSize: "13px",
              color: "#6b7280",
              fontWeight: "600",
            }}
          >
            Email
          </label>

          <div style={{ position: "relative", boxSizing: "border-box" }}>
            <span
              style={{
                position: "absolute",
                left: "14px",
                top: "50%",
                transform: "translateY(-50%)",
                fontSize: "15px",
                opacity: 0.6,
              }}
            >
              ✉️
            </span>

            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={data.email}
              onChange={handleChange}
              style={{
                width: "100%",
                padding: "13px 16px 13px 44px",
                borderRadius: "12px",
                border: "1px solid #e5e7eb",
                fontSize: "14px",
                outline: "none",
                background: "#2f2f2f",
                color: "#ffffff",
                boxSizing: "border-box",
              }}
            />
          </div>
        </div>

        {/* PASSWORD */}
        <div style={{ marginBottom: "26px", boxSizing: "border-box" }}>
          <label
            style={{
              display: "block",
              marginBottom: "8px",
              fontSize: "13px",
              color: "#6b7280",
              fontWeight: "600",
            }}
          >
            Password
          </label>

          <div style={{ position: "relative", boxSizing: "border-box" }}>
            <span
              style={{
                position: "absolute",
                left: "14px",
                top: "50%",
                transform: "translateY(-50%)",
                fontSize: "15px",
                opacity: 0.6,
              }}
            >
              🔒
            </span>

            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={data.password}
              onChange={handleChange}
              style={{
                width: "100%",
                padding: "13px 16px 13px 44px",
                borderRadius: "12px",
                border: "1px solid #e5e7eb",
                fontSize: "14px",
                outline: "none",
                background: "#2f2f2f",
                color: "#ffffff",
                boxSizing: "border-box",
              }}
            />
          </div>
        </div>

        {/* BUTTON */}
        <button
          onClick={handleLogin}
          style={{
            width: "100%",
            padding: "14px",
            borderRadius: "14px",
            border: "none",
            background: "linear-gradient(135deg, #8b5cf6, #a855f7)",
            color: "#ffffff",
            fontSize: "15px",
            fontWeight: "600",
            cursor: "pointer",
            boxSizing: "border-box",
            marginBottom: "16px",
          }}
        >
          🚀 Sign In
        </button>

        {/* MESSAGE */}
        {msg && (
          <p
            style={{
              textAlign: "center",
              padding: "10px",
              borderRadius: "10px",
              fontSize: "13px",
              fontWeight: "500",
              background: isSuccess
                ? "rgba(34,197,94,0.12)"
                : "rgba(239,68,68,0.12)",
              color: isSuccess ? "#16a34a" : "#dc2626",
              boxSizing: "border-box",
            }}
          >
            {msg}
          </p>
        )}
      </div>
    </div>
  );
};

export default Login;
