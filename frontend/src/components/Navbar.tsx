import { Link } from "react-router-dom";

export const Navbar: React.FC = () => {
  return (
    <nav
      style={{
        width: "100%",
        padding: "12px 20px",
        background: "#1f2937",
        marginBottom: "20px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        color: "white",
        boxSizing: "border-box",
      }}
    >
      <h2 style={{ margin: 0 }}>Task Manager</h2>

      <div
        style={{
          display: "flex",
          alignItems: "center",   // <-- KRİTİK FİX
          gap: "16px",
        }}
      >
        <Link
          to="/"
          style={{
            color: "white",
            textDecoration: "none",
            display: "flex",         // <-- Link yüksekliğini sabitler
            alignItems: "center",    // <-- tam hizalama
          }}
        >
          Task List
        </Link>

        <Link
          to="/create"
          style={{
            color: "white",
            textDecoration: "none",
            padding: "6px 12px",
            background: "#4F46E5",
            borderRadius: "6px",
            display: "flex",         // <-- aynı hizayı sağlar
            alignItems: "center",
          }}
        >
          + Create Task
        </Link>
      </div>
    </nav>
  );
};
