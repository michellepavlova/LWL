import { N } from "../../constants/theme";

/* WCAG-safe label — N[600] = 7:1 */
export const Lbl = ({ children }) => (
  <div style={{ fontSize:11, fontWeight:400, letterSpacing:"0.09em", textTransform:"uppercase",
    color:N[600], marginBottom:8, fontFamily:"'Plus Jakarta Sans',sans-serif" }}>
    {children}
  </div>
);
