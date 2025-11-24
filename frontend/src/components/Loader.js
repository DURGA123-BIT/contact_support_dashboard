export default function Loader({ loading }) {
  if (!loading) return null;
  return (
    <div style={{ position: "fixed", top: 0, left: 0, width: "100%", height: "100%", 
                   background: "rgba(0,0,0,0.3)", display: "flex",
                   justifyContent: "center", alignItems: "center",
                   color: "#fff", fontSize: "24px", zIndex: 999 }}>
      Loading...
    </div>
  );
}
