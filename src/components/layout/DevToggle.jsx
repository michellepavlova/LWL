import { ACC_MID, N } from "../../constants/theme";

export function DevToggle({ role, setRole, open, setOpen }) {
  return (
    <div style={{ position:"fixed", bottom:24, right:24, zIndex:9999 }}>
      {open && (
        <div style={{ background:N[900], borderRadius:12, padding:"6px",
          marginBottom:8, boxShadow:"0 8px 24px rgba(0,0,0,.22)", minWidth:140 }}>
          <div style={{ fontSize:9.5, fontWeight:400, color:N[500], textTransform:"uppercase",
            letterSpacing:"0.1em", padding:"4px 8px 6px", fontFamily:"'Plus Jakarta Sans',sans-serif" }}>
            Demo view
          </div>
          {["Parent","Teacher","Admin"].map(r=>(
            <button key={r} onClick={()=>{setRole(r);setOpen(false);}} style={{
              display:"block", width:"100%", textAlign:"left", padding:"6px 10px",
              background:role===r?ACC_MID:"transparent", border:"none", borderRadius:8,
              color:role===r?"#fff":N[500], fontSize:12.5,
              fontWeight:role===r?500:400, cursor:"pointer",
              fontFamily:"'Plus Jakarta Sans',sans-serif", marginBottom:1 }}>
              {r}
            </button>
          ))}
        </div>
      )}
      <button onClick={()=>setOpen(o=>!o)} style={{ background:N[900], border:"none",
        borderRadius:20, padding:"5px 13px", display:"flex", alignItems:"center", gap:6,
        cursor:"pointer", boxShadow:"0 2px 10px rgba(0,0,0,.18)",
        fontFamily:"'Plus Jakarta Sans',sans-serif" }}>
        <span style={{ fontSize:9.5, fontWeight:400, color:N[500], textTransform:"uppercase", letterSpacing:"0.1em" }}>Dev</span>
        <span style={{ width:5, height:5, borderRadius:"50%", background:ACC_MID }}/>
      </button>
    </div>
  );
}
