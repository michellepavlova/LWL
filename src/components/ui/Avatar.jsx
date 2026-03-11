export const Av = ({ initials, color, size=36 }) => (
  <div style={{ width:size, height:size, borderRadius:"50%", background:color, flexShrink:0,
    display:"flex", alignItems:"center", justifyContent:"center",
    fontSize:size*.3, fontWeight:500, color:"rgba(255,255,255,.95)",
    fontFamily:"'Plus Jakarta Sans',sans-serif" }}>
    {initials}
  </div>
);
