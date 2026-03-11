import { N } from "../../constants/theme";
import { Ico } from "./Icon";

export const BackBtn = ({ onClick, label = "Back" }) => (
  <button onClick={onClick} style={{ display: "inline-flex", alignItems: "center", gap: 5,
    background: "none", border: "none", color: N[600], fontSize: 12.5, fontWeight: 400,
    cursor: "pointer", padding: "0 0 28px", fontFamily: "'Plus Jakarta Sans',sans-serif" }}>
    <Ico name="back" size={14} color={N[600]} />
    {label}
  </button>
);
