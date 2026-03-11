import { N } from "../../constants/theme";
import { Ico } from "./Icon";

export const Tile = ({ iconName, label, sub, onClick, delay = 0 }) => (
  <button className="tile" onClick={onClick}
    style={{ background: "#fff", border: `1px solid ${N[200]}`, borderRadius: 12,
      padding: "20px 18px 18px", textAlign: "left", cursor: "pointer",
      fontFamily: "'Plus Jakarta Sans',sans-serif", display: "flex", flexDirection: "column", gap: 18,
      animationDelay: `${delay}s` }}>
    <div style={{ color: N[600] }}><Ico name={iconName} size={18} color={N[600]} /></div>
    <div>
      <div style={{ fontSize: 13.5, fontWeight: 500, color: N[900], lineHeight: 1.3 }}>{label}</div>
      {sub && <div style={{ fontSize: 12, fontWeight: 400, color: N[600], marginTop: 3 }}>{sub}</div>}
    </div>
  </button>
);
