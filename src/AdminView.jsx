import { useState } from "react";
import { Building, Send } from "lucide-react";
import { N, L, ACC, ACC_BG, ACC_BD, ACC_MID, RED, RED_LT, AMB, AMB_LT, H1, H2, TOAST_S } from "./constants/theme";
import { CSS } from "./constants/styles";
import { CLASSES, STUDENTS, UPCOMING } from "./data";
import { fmt, pct, sortC, stFor } from "./utils";
import { Ico, Av, CapBar, Hr, Lbl, Btn, BackBtn, DateBadge, Tile } from "./components/ui";
import { Shell } from "./components/layout/Shell";

export function AdminView({ counts, notes, classUpdates, addClassUpdate }) {
  const [tab,setTab]     = useState("classes");
  const [msgTarget,setMsgTarget] = useState("all");
  const [msgText,setMsgText]   = useState("");
  const [msgClassId,setMsgClassId] = useState(CLASSES[0].id);
  const [sentMsgs,setSentMsgs] = useState([
    { id:1, to:"All families", text:"Reminder: our spring recital is on April 12th at 2 PM. Please RSVP by April 5th!", date:"Mar 5", sender:"Admin" },
    { id:2, to:"Phonics & Spelling (Newbie)", text:"No class this Monday due to the statutory holiday. See you Wednesday!", date:"Mar 3", sender:"Admin" },
  ]);

  const nav = [
    { id:"classes",   label:"Classes",   icon:"book"     },
    { id:"students",  label:"Students",  icon:"classes"  },
    { id:"messaging", label:"Messages",  icon:"inbox"    },
    { id:"reports",   label:"Reports",   icon:"settings" },
  ];
  const total = Object.values(counts).reduce((a,b)=>a+b,0);
  const low   = CLASSES.filter(c=>counts[c.id]<=1).length;
  const totalRevenue = CLASSES.reduce((sum,cls)=>{
    const sessions = cls.semesterWeeks * cls.sessionsPerWeek;
    return sum + cls.price * sessions * counts[cls.id];
  }, 0);

  const sendMsg = () => {
    if(!msgText.trim()) return;
    const toLabel = msgTarget==="all" ? "All families"
      : CLASSES.find(cl=>cl.id===msgClassId)?.name+" class";
    setSentMsgs(p=>[{id:Date.now(),to:toLabel,text:msgText.trim(),date:"Mar 4",sender:"Admin"},...p]);
    setMsgText("");
  };

  return (
    <Shell navItems={nav} activeNav={tab} onNav={setTab}
      rightSlot={null}>

      {/* ── CLASSES ── */}
      {tab==="classes"&&(
        <div className="fi">
          <h1 style={{ ...H1, marginBottom:28 }}>Classes</h1>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:10, marginBottom:32 }} className="stat-grid">
            {[{ l:"Total classes",  v:CLASSES.length, c:ACC     },
              { l:"Total enrolled", v:total,          c:N[800]  },
              { l:"Need filling",   v:low,            c:AMB     }].map(s=>(
              <div key={s.l} style={{ background:"#fff", border:`1px solid ${N[200]}`, borderRadius:12, padding:"22px" }}>
                <div style={{ fontSize:40, fontWeight:500, color:s.c, lineHeight:1, letterSpacing:"-0.03em" }}>{s.v}</div>
                <div style={{ fontSize:12, fontWeight:400, color:N[600], marginTop:10 }}>{s.l}</div>
              </div>
            ))}
          </div>
          <div style={{ background:"#fff", border:`1px solid ${N[200]}`, borderRadius:12, overflow:"hidden" }}>
            <div style={{ display:"grid", gridTemplateColumns:"2fr 1fr 1fr 110px 72px",
              padding:"8px 22px", background:N[50], borderBottom:`1px solid ${N[200]}`,
              fontSize:10.5, fontWeight:400, color:N[600], textTransform:"uppercase", letterSpacing:"0.1em" }}>
              <div>Class</div><div className="col-schedule">Schedule</div><div>Enrolled</div><div className="col-status">Status</div><div/>
            </div>
            {CLASSES.map((c,i)=>{
              const st = stFor({...c,enrolled:counts[c.id]});
              return (
                <div key={c.id} style={{ display:"grid", gridTemplateColumns:"2fr 1fr 1fr 110px 72px",
                  padding:"13px 22px", borderBottom:(i<CLASSES.length-1)?`1px solid ${N[100]}`:"none", alignItems:"center" }}>
                  <div>
                    <div style={{ fontSize:13.5, fontWeight:400, color:N[900] }}>{c.name}</div>
                    <div style={{ fontSize:11.5, fontWeight:400, color:N[600], marginTop:1 }}>{c.teacher} · {c.location}</div>
                  </div>
                  <div className="col-schedule" style={{ fontSize:12.5, fontWeight:400, color:N[700] }}>{c.days}</div>
                  <div>
                    <div style={{ fontSize:13, fontWeight:400, color:N[900] }}>{counts[c.id]}/{c.capacity}</div>
                    <div style={{ marginTop:5 }}><CapBar enrolled={counts[c.id]} capacity={c.capacity}/></div>
                  </div>
                  <div className="col-status" style={{ display:"flex", alignItems:"center", gap:5 }}>
                    <div style={{ width:5, height:5, borderRadius:"50%", background:st.dot, flexShrink:0 }}/>
                    <span style={{ fontSize:11.5, fontWeight:400, color:st.color }}>
                      {counts[c.id]>=4?"Almost full":counts[c.id]>=2?"Filling":counts[c.id]===1?"1 enrolled":"Empty"}
                    </span>
                  </div>
                  <Btn sm v="ghost" onClick={()=>{}}>Edit</Btn>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ── STUDENTS ── */}
      {tab==="students"&&(
        <div className="fi">
          <h1 style={{ ...H1, marginBottom:24 }}>Students</h1>
          <div style={{ background:"#fff", border:`1px solid ${N[200]}`, borderRadius:12, overflow:"hidden" }}>
            <div style={{ display:"grid", gridTemplateColumns:"2fr 1fr 1fr 1fr 80px",
              padding:"8px 22px", background:N[50], borderBottom:`1px solid ${N[200]}`,
              fontSize:10.5, fontWeight:400, color:N[600], textTransform:"uppercase", letterSpacing:"0.1em" }}>
              <div>Student</div><div>Age / Grade</div><div>Classes</div><div>Allergies</div><div>Waiver</div>
            </div>
            {STUDENTS.map((s,i)=>(
              <div key={s.id} style={{ display:"grid", gridTemplateColumns:"2fr 1fr 1fr 1fr 80px",
                padding:"12px 22px", borderBottom:(i<STUDENTS.length-1)?`1px solid ${N[100]}`:"none", alignItems:"center" }}>
                <div style={{ display:"flex", alignItems:"center", gap:9 }}>
                  <Av initials={s.av} color={s.color} size={30}/>
                  <div>
                    <div style={{ fontSize:13.5, fontWeight:400, color:N[900] }}>{s.name}</div>
                    <div style={{ fontSize:11.5, fontWeight:400, color:N[600] }}>{s.school}</div>
                  </div>
                </div>
                <div style={{ fontSize:13, fontWeight:400, color:N[700] }}>{s.age} · {s.grade}</div>
                <div style={{ fontSize:13, fontWeight:400, color:N[700] }}>{s.classIds.length} enrolled</div>
                <div>
                  {s.allergies.length>0
                    ? s.allergies.map(a=><span key={a} style={{ fontSize:11, fontWeight:500, color:RED,
                        background:RED_LT, borderRadius:4, padding:"1px 6px", marginRight:3 }}>{a}</span>)
                    : <span style={{ fontSize:12, color:N[500] }}>None</span>}
                </div>
                <div>
                  <span style={{ fontSize:11.5, fontWeight:500,
                    color:s.photoWaiver?ACC:N[500],
                    background:s.photoWaiver?ACC_BG:N[100],
                    borderRadius:4, padding:"2px 7px" }}>
                    {s.photoWaiver?"Signed":"Pending"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── MESSAGING ── */}
      {tab==="messaging"&&(
        <div className="fi">
          <h1 style={{ ...H1, marginBottom:6 }}>Messages</h1>
          <p style={{ fontSize:13.5, fontWeight:400, color:N[600], marginBottom:32 }}>Send announcements to all families or a specific class.</p>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 320px", gap:40, alignItems:"start" }} className="two-col">
            <div>
              <div style={{ background:"#fff", border:`1px solid ${N[200]}`, borderRadius:12, padding:"22px", marginBottom:20 }}>
                <Lbl>New message</Lbl>
                <div style={{ display:"flex", flexDirection:"column", gap:7, marginBottom:14 }}>
                  {[["all","All families","Every parent receives this"],["class","Specific class","Parents in one class only"]].map(([v,lbl,sub])=>(
                    <button key={v} onClick={()=>setMsgTarget(v)} style={{
                      padding:"10px 14px", borderRadius:8, textAlign:"left", cursor:"pointer",
                      fontFamily:"'Plus Jakarta Sans',sans-serif", transition:"all .12s",
                      border:`1.5px solid ${msgTarget===v?N[900]:N[200]}`,
                      background:msgTarget===v?N[50]:"#fff",
                      display:"flex", alignItems:"center", gap:10 }}>
                      <div style={{ flex:1 }}>
                        <div style={{ display:"flex", alignItems:"center", gap:6, marginBottom:2 }}>
                          {v==="all"&&<Send size={14} color={N[700]} strokeWidth={1.3}/>}
                          {v==="class"&&<Building size={14} color={N[700]} strokeWidth={1.3}/>}
                          <div style={{ fontSize:13, fontWeight:500, color:N[900] }}>{lbl}</div>
                        </div>
                        <div style={{ fontSize:11.5, fontWeight:400, color:N[600] }}>{sub}</div>
                      </div>
                      {msgTarget===v&&<Ico name="check" size={14} color={N[700]}/>}
                    </button>
                  ))}
                </div>
                {msgTarget==="class"&&(
                  <div style={{ marginBottom:14 }}>
                    <Lbl>Select class</Lbl>
                    <select value={msgClassId} onChange={e=>setMsgClassId(Number(e.target.value))}
                      style={{ width:"100%", border:`1px solid ${N[200]}`, borderRadius:8, padding:"9px 12px",
                        fontSize:13, fontFamily:"'Plus Jakarta Sans',sans-serif", color:N[900], background:"#fff" }}>
                      {CLASSES.map(cl=><option key={cl.id} value={cl.id}>{cl.name} — {cl.level} ({cl.days})</option>)}
                    </select>
                  </div>
                )}
                <textarea value={msgText} onChange={e=>setMsgText(e.target.value)} rows={4}
                  placeholder={msgTarget==="all"
                    ?"Write an announcement for all families…"
                    :"Write a message for this class's parents…"}
                  style={{ width:"100%", border:`1.5px solid ${N[200]}`, borderRadius:8, padding:"10px 12px",
                    fontSize:13.5, fontWeight:400, color:N[900], resize:"vertical",
                    fontFamily:"'Plus Jakarta Sans',sans-serif", outline:"none",
                    marginBottom:14, boxSizing:"border-box", background:N[50], lineHeight:1.6 }}/>
                <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
                  <span style={{ fontSize:12, color:N[600] }}>
                    {msgTarget==="all"
                      ?`Sends to ${STUDENTS.length} families`
                      :`Sends to ${STUDENTS.filter(s=>s.classIds.includes(msgClassId)).length} families`}
                  </span>
                  <Btn v="dark" disabled={!msgText.trim()} onClick={sendMsg}>Send message</Btn>
                </div>
              </div>
            </div>
            <div className="fi" style={{ animationDelay:".08s" }}>
              <Lbl>Sent messages</Lbl>
              {sentMsgs.map(m=>(
                <div key={m.id} style={{ background:"#fff", border:`1px solid ${N[200]}`,
                  borderRadius:12, padding:"14px 16px", marginBottom:8 }}>
                  <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:8 }}>
                    <span style={{ fontSize:11, fontWeight:500, background:N[900], color:"#fff",
                      borderRadius:4, padding:"2px 7px" }}>{m.to}</span>
                    <span style={{ fontSize:11, fontWeight:400, color:N[500], marginLeft:"auto" }}>{m.date}</span>
                  </div>
                  <p style={{ fontSize:13, fontWeight:400, color:N[700], lineHeight:1.6, margin:0 }}>{m.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── REPORTS ── */}
      {tab==="reports"&&(
        <div className="fi">
          <h1 style={{ ...H1, marginBottom:6 }}>Reports</h1>
          <p style={{ fontSize:13.5, fontWeight:400, color:N[600], marginBottom:32 }}>Spring 2025 semester overview.</p>
          {/* Top metrics */}
          <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:10, marginBottom:32 }} className="stat-grid">
            {[
              { l:"Semester revenue",  v:fmt(totalRevenue), c:ACC   },
              { l:"Total enrollments", v:total,             c:N[800]},
              { l:"Active classes",    v:CLASSES.length,    c:N[700]},
              { l:"Students",          v:STUDENTS.length,   c:N[700]},
            ].map(s=>(
              <div key={s.l} style={{ background:"#fff", border:`1px solid ${N[200]}`, borderRadius:12, padding:"20px" }}>
                <div style={{ fontSize:32, fontWeight:500, color:s.c, lineHeight:1, letterSpacing:"-0.02em" }}>{s.v}</div>
                <div style={{ fontSize:12, fontWeight:400, color:N[600], marginTop:8 }}>{s.l}</div>
              </div>
            ))}
          </div>
          {/* Bookings by subject */}
          <Lbl>Enrollment by subject</Lbl>
          <div style={{ background:"#fff", border:`1px solid ${N[200]}`, borderRadius:12, padding:"20px 24px", marginBottom:24 }}>
            {Object.entries(
              CLASSES.reduce((acc,cls)=>{
                if(!acc[cls.subject]) acc[cls.subject]={enrolled:0,capacity:0,revenue:0};
                acc[cls.subject].enrolled += counts[cls.id];
                acc[cls.subject].capacity += cls.capacity;
                acc[cls.subject].revenue  += cls.price * cls.semesterWeeks * cls.sessionsPerWeek * counts[cls.id];
                return acc;
              },{})
            ).sort((a,b)=>b[1].enrolled-a[1].enrolled).map(([subj,d],i,arr)=>(
              <div key={subj} style={{ marginBottom:(i<arr.length-1)?16:0 }}>
                <div style={{ display:"flex", justifyContent:"space-between", marginBottom:5 }}>
                  <span style={{ fontSize:13, fontWeight:500, color:N[900] }}>{subj}</span>
                  <div style={{ display:"flex", gap:16 }}>
                    <span style={{ fontSize:12, fontWeight:400, color:N[600] }}>{d.enrolled}/{d.capacity} seats</span>
                    <span style={{ fontSize:13, fontWeight:500, color:ACC }}>{fmt(d.revenue)}</span>
                  </div>
                </div>
                <div style={{ height:5, background:N[100], borderRadius:99, overflow:"hidden" }}>
                  <div style={{ height:"100%", width:`${Math.round(d.enrolled/d.capacity*100)}%`,
                    background:d.enrolled===d.capacity?RED:d.enrolled/d.capacity>0.5?AMB:ACC_MID,
                    borderRadius:99, transition:"width .4s" }}/>
                </div>
              </div>
            ))}
          </div>
          {/* Per-teacher breakdown */}
          <Lbl>By teacher</Lbl>
          <div style={{ background:"#fff", border:`1px solid ${N[200]}`, borderRadius:12, overflow:"hidden" }}>
            <div style={{ display:"grid", gridTemplateColumns:"1.5fr 1fr 1fr 1fr",
              padding:"8px 22px", background:N[50], borderBottom:`1px solid ${N[200]}`,
              fontSize:10.5, fontWeight:400, color:N[600], textTransform:"uppercase", letterSpacing:"0.1em" }}>
              <div>Teacher</div><div>Classes</div><div>Students</div><div>Revenue</div>
            </div>
            {Object.entries(
              CLASSES.reduce((acc,cls)=>{
                if(!acc[cls.teacher]) acc[cls.teacher]={classes:0,students:0,revenue:0};
                acc[cls.teacher].classes++;
                acc[cls.teacher].students += counts[cls.id];
                acc[cls.teacher].revenue  += cls.price * cls.semesterWeeks * cls.sessionsPerWeek * counts[cls.id];
                return acc;
              },{})
            ).map(([teacher,d],i,arr)=>(
              <div key={teacher} style={{ display:"grid", gridTemplateColumns:"1.5fr 1fr 1fr 1fr",
                padding:"12px 22px", borderBottom:(i<arr.length-1)?`1px solid ${N[100]}`:"none", alignItems:"center" }}>
                <span style={{ fontSize:13.5, fontWeight:400, color:N[900] }}>{teacher}</span>
                <span style={{ fontSize:13, fontWeight:400, color:N[700] }}>{d.classes}</span>
                <span style={{ fontSize:13, fontWeight:400, color:N[700] }}>{d.students}</span>
                <span style={{ fontSize:13, fontWeight:500, color:ACC }}>{fmt(d.revenue)}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </Shell>
  );
}

/* ─────────────────────────────────────────────
   TYPE — 2 weights: 400 + 500. No serif in UI.
───────────────────────────────────────────── */
