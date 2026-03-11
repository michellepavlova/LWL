import { N } from "../../constants/theme";

export const DateBadge = ({ dow, day }) => (
  <div style={{ width: 42, textAlign: "center", flexShrink: 0 }}>
    <div style={{ fontSize: 10, fontWeight: 400, color: N[600], textTransform: "uppercase", letterSpacing: "0.08em" }}>{dow}</div>
    <div style={{ fontSize: 22, fontWeight: 500, color: N[900], lineHeight: 1.1, marginTop: 1 }}>{day}</div>
  </div>
);
