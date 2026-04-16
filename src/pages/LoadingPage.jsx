import { motion } from "framer-motion";

export default function LoadingPage() {
  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        background: "#0f172a",
        color: "white",
      }}
    >
      <motion.div
        style={{
          width: 60,
          height: 60,
          border: "5px solid #334155",
          borderTop: "5px solid #38bdf8",
          borderRadius: "50%",
        }}
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
      />

      <h2 style={{ marginTop: 20 }}>...</h2>
    </div>
  );
}