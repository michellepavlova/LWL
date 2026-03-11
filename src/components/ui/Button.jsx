import { ACC, N } from "../../constants/theme";

/* Buttons */
export const Btn = ({ children, onClick, disabled, full, sm, v="lime" }) => {
  const V = {
    lime:  { bg:ACC,   fg:"#fff", border:"none"               },
    dark:  { bg:N[900],fg:"#fff", border:"none"               },
    ghost: { bg:"#fff", fg:N[700], border:`1px solid ${N[300]}` }, /* N[700] on white = 9.5:1 */
  };
  const s = disabled ? { bg:N[100], fg:N[500], border:"none" } : V[v];
  return (
    <button onClick={onClick} disabled={disabled} className={disabled?"":"btnhov"}
      style={{ display:"inline-flex", alignItems:"center", justifyContent:"center", gap:6,
        padding:sm?"6px 13px":"9px 20px", borderRadius:8,
        background:s.bg, color:s.fg, border:s.border||"none",
        fontWeight:500, fontSize:sm?12:13.5, cursor:disabled?"not-allowed":"pointer",
        width:full?"100%":"auto", fontFamily:"'Plus Jakarta Sans',sans-serif",
        transition:"all .12s", letterSpacing:"0.01em" }}>
      {children}
    </button>
  );
};
