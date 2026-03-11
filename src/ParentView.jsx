import { useState } from "react";
import {
  AlertTriangle,
  Calendar,
  Check,
  CheckCircle,
  CreditCard,
  DollarSign,
  Globe,
  ImageOff,
  SlidersHorizontal,
  Smartphone,
  Upload,
  User,
  Users,
  X,
} from "lucide-react";
import { N, L, ACC, ACC_BG, ACC_BD, ACC_MID, RED, RED_LT, AMB, AMB_LT, H1, H2, TOAST_S } from "./constants/theme";
import { CSS } from "./constants/styles";
import { CLASSES, STUDENTS, UPCOMING } from "./data";
import { fmt, pct, sortC, stFor } from "./utils";
import { Ico, Av, CapBar, Hr, Lbl, Btn, BackBtn, DateBadge, Tile } from "./components/ui";
import { Shell } from "./components/layout/Shell";

export function BalPill({ balance, balLow, goWallet }) {
  return (
    <div style={{ display:"flex", alignItems:"center", gap:8 }}>
      <span className="bal-label" style={{ fontSize:11, fontWeight:400, color:N[600] }}>Balance</span>
      <div onClick={goWallet} style={{
        background:balLow?RED_LT:ACC_BG,
        border:`1px solid ${balLow?"#fca5a5":ACC_BD}`,
        borderRadius:20, padding:"3px 12px", cursor:"pointer" }}>
        <span style={{ fontSize:14, fontWeight:500, color:balLow?RED:ACC }}>{fmt(balance)}</span>
      </div>
    </div>
  );
}

export function ParentView({ notes,classUpdates,balance,txs,addTopUp,bookClass,counts,enrollments,cancelEnrollment }) {
  const [tab,setTab]         = useState("home");
  const [screen,setScreen]   = useState(null);
  const [child,setChild]     = useState(null);
  const [booking,setBooking] = useState(null);
  const [topAmt,setTopAmt]   = useState("");
  const [payMethod,setPayMethod] = useState("card");
  const [topStep,setTopStep] = useState(1);
  const [bookStep,setBookStep] = useState(1);
  const [subj,setSubj]       = useState("All");
  const [filterOpen,setFilterOpen] = useState(false);
  const [fLevel,setFLevel] = useState("All");
  const [fDay,setFDay]     = useState("All");
  const [fAge,setFAge]     = useState("All");
  const [fLoc,setFLoc]     = useState("All");
  const [toast,setToast]     = useState(null);
  const [cancelModal,setCancelModal] = useState(null);   /* {studentId, classId} */
  const [cancelResult,setCancelResult] = useState(null); /* {eligible, refundAmt, className} */
  const [kebabOpen,setKebabOpen] = useState(null);        /* classId of open kebab menu */

  const showToast = m=>{setToast(m);setTimeout(()=>setToast(null),2400);};
  const allWithCounts = CLASSES.map(c=>({...c,enrolled:counts[c.id]}));
  const sorted = sortC(allWithCounts).filter(c=>{
    if(subj!=="All"&&c.subject!==subj) return false;
    if(fLevel!=="All"&&c.level!==fLevel) return false;
    if(fAge!=="All"){
      const [mn,mx]=fAge.split("-").map(Number);
      if((c.ageMax<mn)||c.ageMin>mx) return false;
    }
    if(fDay!=="All"&&!c.days.toLowerCase().includes(fDay.toLowerCase())) return false;
    if(fLoc!=="All"&&c.location!==fLoc) return false;
    return true;
  });
  const activeFilters = [subj!=="All"?subj:null,fLevel!=="All"?fLevel:null,fAge!=="All"?fAge:null,fDay!=="All"?fDay:null,fLoc!=="All"?fLoc:null].filter(Boolean).length;
  const availableClasses = sorted.filter(cl=>cl.enrolled<cl.capacity);
  const fullClasses      = sorted.filter(cl=>cl.enrolled>=cl.capacity);

  const nav = [
    { id:"home",    label:"Home",    icon:"home"    },
    { id:"classes", label:"Classes", icon:"classes" },
    { id:"wallet",  label:"Wallet",  icon:"wallet"  },
  ];

  const handleParentNav = t => { setTab(t); setScreen(null); };

  const goWallet = () => { setTab("wallet"); setScreen(null); };
  const balLow = (balance<20);
  const balanceProps = { balance, balLow, goWallet };
  return (
    <Shell navItems={nav} activeNav={tab} onNav={handleParentNav} balanceProps={balanceProps}>
      {toast && <div style={TOAST_S}>{toast}</div>}

      {/* ── HOME ── */}
      {tab==="home"&&!screen&&(
        <div>
          <div className="fi" style={{ marginBottom:44 }}>
            <h1 className="h1" style={H1}>Good morning, Sarah.</h1>
            <p style={{ fontSize:14, fontWeight:400, color:N[600], marginTop:6 }}>Here's what's on this week.</p>
          </div>

          <div style={{ display:"grid", gridTemplateColumns:"1fr 280px", gap:52, alignItems:"start" }} className="two-col">
            <div>
              <Lbl>Shortcuts</Lbl>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, marginBottom:48 }} className="tile-grid">
                {[
                  { n:"topup",   label:"Top up wallet",   sub:`${fmt(balance)} remaining`,     d:0,    fn:()=>{setTab("wallet");setScreen("topup");setTopStep(1);setTopAmt("");}},
                  { n:"classes", label:"Browse classes",  sub:`${CLASSES.length} available`,   d:.05,  fn:()=>{setTab("classes");setScreen(null);}},
                  { n:"note",    label:"Teacher updates", sub:"Notes & messages",               d:.1,   fn:()=>{setChild(STUDENTS[0]);setScreen("childProfile");}},
                  { n:"history", label:"Transactions",    sub:"Last: Feb 27",                  d:.15,  fn:()=>{setTab("wallet");setScreen("history");}},
                ].map(c=>(
                  <Tile key={c.label} iconName={c.n}
                    label={c.label} sub={c.sub} onClick={c.fn} delay={c.d}/>
                ))}
              </div>

              {/* Upcoming — plain Plus Jakarta Sans date, no serif */}
              <Lbl>Upcoming classes</Lbl>
              <div style={{ background:"#fff", border:`1px solid ${N[200]}`, borderRadius:12, overflow:"hidden" }}>
                {UPCOMING.map((u,i)=>{
                  const cls = CLASSES.find(c=>c.id===u.classId);
                  return (
                    <div key={u.id} className="fi upcoming-row" style={{ display:"flex", alignItems:"center", gap:18,
                      padding:"16px 20px", borderBottom:(i<UPCOMING.length-1)?`1px solid ${N[100]}`:"none",
                      animationDelay:`${.08+i*.05}s` }}>
                      {/* Date badge — all Plus Jakarta Sans */}
                      <DateBadge dow={u.dow} day={u.day}/>
                      <div style={{ width:1, height:24, background:N[200], flexShrink:0 }}/>
                      <div style={{ flex:1 }}>
                        <div style={{ fontSize:14, fontWeight:500, color:N[900] }}>{cls.name}</div>
                        <div style={{ fontSize:12, fontWeight:400, color:N[600], marginTop:2 }}>{u.time} · {u.child}</div>
                      </div>
                      <Ico name="chevron" size={14} color={N[600]}/>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* My children sidebar */}
            <div className="fi" style={{ animationDelay:".1s" }}>
              <Lbl>My children</Lbl>
              {STUDENTS.slice(0,2).map(s=>{
                const upd = (notes[s.id]||[]).filter(n=>n.type==="shared");
                return (
                  <button key={s.id} className="tile" onClick={()=>{setChild(s);setScreen("childProfile");}} style={{
                    width:"100%", textAlign:"left", background:"#fff", border:`1px solid ${N[200]}`,
                    borderRadius:12, padding:"14px 16px", marginBottom:8, cursor:"pointer",
                    fontFamily:"'Plus Jakarta Sans',sans-serif", display:"flex", alignItems:"center", gap:12 }}>
                    <Av initials={s.av} color={s.color} size={38}/>
                    <div style={{ flex:1 }}>
                      <div style={{ fontSize:13.5, fontWeight:500, color:N[900] }}>{s.name}</div>
                      <div style={{ fontSize:12, fontWeight:400, color:N[600], marginTop:2 }}>
                        Age {s.age} · {s.grade} · {s.classIds.length} classes
                      </div>
                    </div>
                    {upd.length>0&&(
                      <div style={{ minWidth:18, height:18, borderRadius:9, background:RED,
                        display:"flex", alignItems:"center", justifyContent:"center",
                        fontSize:10, fontWeight:500, color:"#fff", padding:"0 5px" }}>{upd.length}</div>
                    )}
                    <Ico name="chevron" size={14} color={N[600]}/>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ── CHILD PROFILE ── */}
      {screen==="childProfile"&&child&&(
        <div className="fi" onClick={()=>setKebabOpen(null)}>
          <BackBtn onClick={()=>setScreen(null)} label="Home"/>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 280px", gap:52, alignItems:"start" }} className="profile-grid">
            <div>
              <div style={{ display:"flex", alignItems:"center", gap:16, marginBottom:32 }}>
                <Av initials={child.av} color={child.color} size={52}/>
                <div>
                  <h1 style={H1}>{child.name}</h1>
                  <p style={{ fontSize:13, fontWeight:400, color:N[600], marginTop:3 }}>Age {child.age} · {child.grade} · {child.school}</p>
                </div>
              </div>

              {/* Intake tags */}
              <div style={{ display:"flex", gap:8, flexWrap:"wrap", marginBottom:24 }}>
                {child.allergies.length>0&&child.allergies.map(a=>(
                  <span key={a} style={{ fontSize:11.5, fontWeight:500, color:RED, background:RED_LT,
                    border:`1px solid #fca5a5`, borderRadius:20, padding:"3px 10px" }}><AlertTriangle size={12} color="currentColor" strokeWidth={1.4} style={{display:"inline-block",verticalAlign:"middle",marginRight:4}}/>{a}</span>
                ))}
                <span style={{ fontSize:11.5, fontWeight:400, color:child.photoWaiver?ACC:N[600],
                  background:child.photoWaiver?ACC_BG:N[100],
                  border:`1px solid ${child.photoWaiver?ACC_BD:N[200]}`, borderRadius:20, padding:"3px 10px" }}>
                  {child.photoWaiver
                    ? <Globe size={12} color="currentColor" strokeWidth={1.4} style={{display:"inline-block",verticalAlign:"middle",marginRight:4}}/>
                    : <ImageOff size={12} color="currentColor" strokeWidth={1.4} style={{display:"inline-block",verticalAlign:"middle",marginRight:4}}/>
                  }{child.photoWaiver?"Photo waiver signed":"No photo consent"}
                </span>
                <span style={{ fontSize:11.5, fontWeight:400, color:N[600], background:N[100],
                  border:`1px solid ${N[200]}`, borderRadius:20, padding:"3px 10px" }}>
                  DOB: {child.dob}
                </span>
              </div>

              {/* Emergency contact */}
              <div style={{ background:N[50], border:`1px solid ${N[200]}`, borderRadius:8,
                padding:"10px 14px", marginBottom:24, fontSize:12.5, color:N[700] }}>
                <span style={{ fontWeight:500 }}>Emergency contact: </span>{child.emergencyContact}
              </div>

              <Lbl>Enrolled classes</Lbl>
              {child.classIds.length===0?(
                <div style={{ background:"#fff", border:`1px dashed ${N[300]}`, borderRadius:12,
                  padding:"28px 20px", textAlign:"center", marginBottom:24 }}>
                  <Ico name="classes" size={20} color={N[400]}/>
                  <div style={{ fontSize:13, fontWeight:400, color:N[600], marginTop:8 }}>No active enrollments</div>
                </div>
              ):(
                <div style={{ background:"#fff", border:`1px solid ${N[200]}`, borderRadius:12, overflow:"hidden", marginBottom:24 }}>
                  {child.classIds.map((cid,i)=>{
                    const cls = CLASSES.find(c=>c.id===cid);
                    if(!cls) return null;
                    const totalSessions = cls.semesterWeeks * cls.sessionsPerWeek;
                    const sessionsLeft = (child.weeksRemaining||cls.semesterWeeks) * cls.sessionsPerWeek;
                    const semTotal = cls.price * sessionsLeft;
                    /* 48h eligibility check for this enrollment */
                    const enr = enrollments.find(e=>e.studentId===child.id&&e.classId===cid);
                    const hoursElapsed = enr ? (Date.now()-enr.enrolledAt)/3600000 : 999;
                    const refundEligible = hoursElapsed > 48;
                    return (
                      <div key={cid} style={{ padding:"16px 20px",
                        borderBottom:(i<child.classIds.length-1)?`1px solid ${N[100]}`:"none",
                        position:"relative" }}>
                        <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between", gap:8 }}>
                          <div style={{ flex:1 }}>
                            <div style={{ fontSize:14, fontWeight:500, color:N[900], marginBottom:2 }}>{cls.name}</div>
                            <div style={{ fontSize:12, fontWeight:400, color:N[600] }}>
                              {cls.teacher} · {cls.days} · {cls.time}
                            </div>
                            <div style={{ fontSize:11.5, fontWeight:400, color:N[600], marginTop:2 }}>
                              {cls.semester} · {cls.location} · {sessionsLeft}/{totalSessions} sessions remaining
                            </div>
                          </div>
                          {/* Price + kebab */}
                          <div style={{ display:"flex", alignItems:"flex-start", gap:10, flexShrink:0 }}>
                            <div style={{ textAlign:"right" }}>
                              <div style={{ fontSize:14, fontWeight:500, color:N[900] }}>{fmt(semTotal)}</div>
                              <div style={{ fontSize:10.5, fontWeight:400, color:N[600], marginTop:1 }}>semester</div>
                            </div>
                            {/* Kebab trigger */}
                            <div style={{ position:"relative" }}>
                              <button
                                onClick={e=>{e.stopPropagation();setKebabOpen(kebabOpen===cid?null:cid);}}
                                style={{ width:28, height:28, borderRadius:6, border:`1px solid ${N[200]}`,
                                  background:"#fff", cursor:"pointer", display:"flex", alignItems:"center",
                                  justifyContent:"center", color:N[600], padding:0,
                                  fontFamily:"'Plus Jakarta Sans',sans-serif" }}>
                                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                                  <circle cx="7" cy="3" r="1.2" fill={N[600]}/>
                                  <circle cx="7" cy="7" r="1.2" fill={N[600]}/>
                                  <circle cx="7" cy="11" r="1.2" fill={N[600]}/>
                                </svg>
                              </button>
                              {/* Dropdown */}
                              {kebabOpen===cid&&(
                                <div style={{ position:"absolute", top:32, right:0, zIndex:50,
                                  background:"#fff", border:`1px solid ${N[200]}`, borderRadius:10,
                                  boxShadow:"0 4px 20px rgba(0,0,0,0.10)", minWidth:180, overflow:"hidden" }}>
                                  <button onClick={()=>{setKebabOpen(null);showToast("Schedule coming soon");}}
                                    style={{ width:"100%", textAlign:"left", padding:"10px 14px",
                                      background:"none", border:"none", cursor:"pointer",
                                      fontSize:13, fontWeight:400, color:N[800],
                                      fontFamily:"'Plus Jakarta Sans',sans-serif",
                                      display:"flex", alignItems:"center", gap:9 }}>
                                    <Calendar size={13} color={N[600]} strokeWidth={1.5} style={{flexShrink:0}}/>
                                    View schedule
                                  </button>
                                  <div style={{ height:1, background:N[100] }}/>
                                  <button onClick={()=>{setKebabOpen(null);setCancelModal({studentId:child.id,classId:cid});}}
                                    style={{ width:"100%", textAlign:"left", padding:"10px 14px",
                                      background:"none", border:"none", cursor:"pointer",
                                      fontSize:13, fontWeight:400, color:RED,
                                      fontFamily:"'Plus Jakarta Sans',sans-serif",
                                      display:"flex", alignItems:"center", gap:9 }}>
                                    <X size={13} color={RED} strokeWidth={1.5} style={{flexShrink:0}}/>
                                    Cancel enrollment
                                  </button>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                        <div style={{ marginTop:8 }}><CapBar enrolled={totalSessions-sessionsLeft} capacity={totalSessions}/></div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Teacher updates */}
            <div className="fi" style={{ animationDelay:".08s" }}>

              {/* Individual updates for this child */}
              <Lbl>Updates for {child.name.split(" ")[0]}</Lbl>
              {(notes[child.id]||[]).filter(n=>n.type==="shared").length===0?(
                <div style={{ background:"#fff", border:`1px dashed ${N[300]}`, borderRadius:12,
                  padding:"24px 20px", textAlign:"center", marginBottom:24 }}>
                  <Ico name="note" size={20} color={N[400]}/>
                  <div style={{ fontSize:13, fontWeight:400, color:N[600], marginTop:8 }}>No individual updates yet</div>
                </div>
              ):(
                <div style={{ marginBottom:24 }}>
                  {(notes[child.id]||[]).filter(n=>n.type==="shared").map(n=>{
                    const cls = CLASSES.find(cl=>child.classIds.includes(cl.id));
                    return (
                      <div key={n.id} style={{ background:"#fff", border:`1px solid ${N[200]}`,
                        borderRadius:12,
                        padding:"14px 16px", marginBottom:8 }}>
                        <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:8 }}>
                          <Av initials={cls?.teacher.split(" ").pop().slice(0,2).toUpperCase()||"T"} color={ACC} size={26}/>
                          <div>
                            <div style={{ fontSize:13, fontWeight:500, color:N[900] }}>{cls?.teacher}</div>
                            <div style={{ fontSize:11, fontWeight:400, color:N[600] }}>{n.date}</div>
                          </div>
                          <span style={{ marginLeft:"auto", fontSize:10.5, background:ACC_BG, color:ACC,
                            borderRadius:4, padding:"2px 7px", fontWeight:500, display:"inline-flex", alignItems:"center", gap:4 }}><User size={11} color="currentColor" strokeWidth={1.5} style={{display:"block",flexShrink:0}}/>Just you</span>
                        </div>
                        <p style={{ fontSize:13.5, fontWeight:400, color:N[700], lineHeight:1.7, margin:0 }}>{n.text}</p>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Class-wide updates for each class the child is enrolled in */}
              <Lbl>Class updates</Lbl>
              {child.classIds.map(cid=>{
                const cls = CLASSES.find(cl=>cl.id===cid);
                const updates = (classUpdates[cid]||[]);
                if(!cls||updates.length===0) return null;
                return (
                  <div key={cid} style={{ marginBottom:16 }}>
                    <div style={{ fontSize:12, fontWeight:500, color:N[700], marginBottom:6 }}>{cls.name}</div>
                    {updates.map(u=>(
                      <div key={u.id} style={{ background:"#fff", border:`1px solid ${N[200]}`,
                        borderRadius:12,
                        padding:"12px 14px", marginBottom:6 }}>
                        <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:7 }}>
                          <Av initials={u.teacher.split(" ").pop().slice(0,2).toUpperCase()} color={N[600]} size={22}/>
                          <div>
                            <div style={{ fontSize:12.5, fontWeight:500, color:N[900] }}>{u.teacher}</div>
                            <div style={{ fontSize:11, fontWeight:400, color:N[600] }}>{u.date}</div>
                          </div>
                          <span style={{ marginLeft:"auto", fontSize:10.5, background:N[100], color:N[600],
                            borderRadius:4, padding:"2px 7px", fontWeight:400, display:"inline-flex", alignItems:"center", gap:4 }}><Users size={11} color="currentColor" strokeWidth={1.5} style={{display:"block",flexShrink:0}}/>Whole class</span>
                        </div>
                        <p style={{ fontSize:13, fontWeight:400, color:N[700], lineHeight:1.65, margin:0 }}>{u.text}</p>
                        {u.photo&&<div style={{ marginTop:8, fontSize:11.5, color:N[600], display:"flex", alignItems:"center", gap:4 }}><Upload size={11} color={N[500]} strokeWidth={1.4} style={{display:"block",flexShrink:0}}/>{u.photo}</div>}
                      </div>
                    ))}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ── WALLET ── */}
      {tab==="wallet"&&!screen&&(
        <div className="fi">
          <h1 style={{ ...H1, marginBottom:6 }}>Wallet</h1>
          <p style={{ fontSize:14, fontWeight:400, color:N[600], marginBottom:44 }}>Manage your credits and payments.</p>
          <div className="wallet-grid" style={{ display:"grid", gridTemplateColumns:"1fr 280px", gap:52, alignItems:"start" }}>
            <div>
              <div style={{ background:N[900], borderRadius:12, padding:"28px 30px", marginBottom:12 }} className="wallet-hero">
                <div style={{ fontSize:11, fontWeight:400, letterSpacing:"0.1em", textTransform:"uppercase",
                  color:N[500], marginBottom:10 }}>Credit balance</div>
                {/* Large number — Plus Jakarta Sans, no serif */}
                <div style={{ fontSize:52, fontWeight:500, color:(balance<20)?"#f87171":"#fff",
                  lineHeight:1, letterSpacing:"-0.03em" }} className="wallet-num">
                  {fmt(balance)}
                </div>
                {(balance<20)&&<div style={{ marginTop:8, fontSize:12.5, fontWeight:400, color:"#f87171" }}>
                  Running low — top up before your next class</div>}
              </div>

              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, marginBottom:44 }} className="tile-grid">
                <Tile iconName="topup"   label="Top up wallet"
                  sub="Add credits instantly" onClick={()=>{setScreen("topup");setTopStep(1);setTopAmt("");}} delay={.04}/>
                <Tile iconName="history" label="Transaction history"
                  sub={`${txs.length} records`} onClick={()=>setScreen("history")} delay={.08}/>
              </div>

              <Lbl>Recent transactions</Lbl>
              <div style={{ background:"#fff", border:`1px solid ${N[200]}`, borderRadius:12, overflow:"hidden" }}>
                {txs.slice(0,4).map((tx,i)=>(
                  <div key={tx.id} style={{ display:"flex", alignItems:"center", gap:12, padding:"14px 20px",
                    borderBottom:(i<3)?`1px solid ${N[100]}`:"none" }} className="tx-row">
                    <div style={{ width:30, height:30, borderRadius:8, flexShrink:0,
                      background:tx.type==="credit"?ACC_BG:tx.type==="cancel"?N[100]:RED_LT,
                      display:"flex", alignItems:"center", justifyContent:"center" }}>
                      <Ico name={tx.type==="credit"?"up":tx.type==="cancel"?"history":"down"} size={14} color={tx.type==="credit"?ACC:tx.type==="cancel"?N[600]:RED}/>
                    </div>
                    <div style={{ flex:1 }}>
                      <div style={{ fontSize:13.5, fontWeight:400, color:N[900] }}>{tx.desc}</div>
                      <div style={{ fontSize:11.5, fontWeight:400, color:N[600], marginTop:1 }}>{tx.date}</div>
                    </div>
                    <div style={{ fontSize:14, fontWeight:500, color:tx.type==="credit"?ACC:tx.type==="cancel"?N[600]:RED }}>
                      {tx.type==="credit"?"+":tx.type==="cancel"?"—":"-"}{tx.type==="cancel"?"no refund":fmt(tx.amount)}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="fi" style={{ animationDelay:".1s" }}>
              <div style={{ background:"#fff", border:`1px solid ${N[200]}`, borderRadius:12, padding:"20px 22px" }}>
                <Lbl>How credits work</Lbl>
                {[{ t:"Pre-loaded credits", b:"Credits are deducted automatically when you confirm a booking." },
                  { t:"No expiry",          b:"Credits never expire. Top up any amount and use them at your pace." },
                  { t:"Easy refunds",       b:"Unused credits can be refunded with 48 hours' notice." },
                ].map((x,i,arr)=>(
                  <div key={i}>
                    <div style={{ fontSize:13.5, fontWeight:500, color:N[900], marginBottom:3 }}>{x.t}</div>
                    <div style={{ fontSize:12.5, fontWeight:400, color:N[600], lineHeight:1.65 }}>{x.b}</div>
                    {(i<arr.length-1)&&<Hr/>}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── TOP-UP ── */}
      {screen==="topup"&&(
        <div className="fi" style={{ maxWidth:400 }}>
          <BackBtn onClick={()=>setScreen(null)}/>
          <h1 style={{ ...H1, marginBottom:4 }}>Top up wallet</h1>
          <p style={{ fontSize:13.5, fontWeight:400, color:N[600], marginBottom:30 }}>
            Current balance: <strong style={{ fontWeight:500, color:ACC }}>{fmt(balance)}</strong>
          </p>
          {topStep===1&&(<>
            <Lbl>Select amount</Lbl>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:8, marginBottom:14 }}>
              {[10,25,50,100].map(v=>(
                <button key={v} onClick={()=>setTopAmt(String(v))} style={{
                  padding:"14px 0", borderRadius:8, cursor:"pointer",
                  fontFamily:"'Plus Jakarta Sans',sans-serif",
                  border:`1.5px solid ${topAmt===String(v)?ACC:N[200]}`,
                  background:topAmt===String(v)?ACC_BG:"#fff",
                  fontSize:16, fontWeight:500,
                  color:topAmt===String(v)?ACC:N[700],
                  transition:"all .12s" }}>${v}</button>
              ))}
            </div>
            <Lbl>Custom amount</Lbl>
            <div style={{ display:"flex", alignItems:"center", border:`1.5px solid ${N[200]}`,
              borderRadius:8, overflow:"hidden", background:"#fff", marginBottom:24 }}>
              <span style={{ padding:"0 13px", fontSize:18, fontWeight:500, color:N[400],
                fontFamily:"'Plus Jakarta Sans',sans-serif" }}>$</span>
              <input type="number" value={topAmt} onChange={e=>setTopAmt(e.target.value)} placeholder="0.00"
                style={{ flex:1, border:"none", outline:"none", fontSize:18, fontWeight:500,
                  padding:"12px 0", color:N[900], fontFamily:"'Plus Jakarta Sans',sans-serif", background:"transparent" }}/>
            </div>
            <Btn full v="dark" disabled={!topAmt||parseFloat(topAmt)<=0} onClick={()=>setTopStep(2)}>Continue</Btn>
          </>)}
          {topStep===2&&(<>
            <Lbl>Payment method</Lbl>
            <div style={{ display:"flex", flexDirection:"column", gap:7, marginBottom:18 }}>
              {[{id:"card",label:"Credit / Debit Card",icon:"card"},{id:"paypal",label:"PayPal",icon:"paypal"},{id:"apple",label:"Apple Pay",icon:"apple"}].map(m=>(
                <button key={m.id} onClick={()=>setPayMethod(m.id)} style={{
                  display:"flex", alignItems:"center", gap:12, padding:"12px 14px",
                  border:`1.5px solid ${payMethod===m.id?ACC:N[200]}`,
                  background:payMethod===m.id?ACC_BG:"#fff",
                  borderRadius:8, cursor:"pointer", fontFamily:"'Plus Jakarta Sans',sans-serif", transition:"all .12s" }}>
                  <span style={{ width:24, display:"flex", alignItems:"center", justifyContent:"center" }}>
                          {m.icon==="card"&&<CreditCard size={18} color={N[700]} strokeWidth={1.3}/>}
                          {m.icon==="paypal"&&<DollarSign size={18} color={N[700]} strokeWidth={1.3}/>}
                          {m.icon==="apple"&&<Smartphone size={18} color={N[700]} strokeWidth={1.3}/>}
                        </span>
                  <span style={{ fontSize:13.5, fontWeight:400, color:N[900] }}>{m.label}</span>
                  {payMethod===m.id&&<span style={{ marginLeft:"auto" }}><Ico name="check" size={16} color={ACC}/></span>}
                </button>
              ))}
            </div>
            <div style={{ background:N[50], borderRadius:8, padding:"14px 18px", marginBottom:18 }}>
              {[["Amount",fmt(parseFloat(topAmt))],["Processing fee","$0.00"]].map(([k,v])=>(
                <div key={k} style={{ display:"flex", justifyContent:"space-between",
                  fontSize:13, fontWeight:400, color:N[600], marginBottom:6 }}>
                  <span>{k}</span><span>{v}</span>
                </div>
              ))}
              <Hr/>
              <div style={{ display:"flex", justifyContent:"space-between", fontSize:14, fontWeight:500, color:N[900] }}>
                <span>Total</span><span style={{ color:ACC }}>{fmt(parseFloat(topAmt))}</span>
              </div>
            </div>
            <Btn full v="dark" onClick={()=>{addTopUp(parseFloat(topAmt));setTopStep(3);}}>
              Pay {fmt(parseFloat(topAmt))}
            </Btn>
          </>)}
          {topStep===3&&(
            <div style={{ textAlign:"center", padding:"52px 0" }}>
              <div style={{ width:56, height:56, borderRadius:"50%", background:ACC_BG,
                border:`1.5px solid ${ACC}`, display:"flex", alignItems:"center", justifyContent:"center",
                margin:"0 auto 18px" }}>
                <Ico name="check" size={24} color={ACC}/>
              </div>
              <h2 style={{ ...H2, marginBottom:6 }}>Payment successful</h2>
              <p style={{ fontSize:13, fontWeight:400, color:N[600] }}>Added to your wallet</p>
              <div style={{ fontSize:48, fontWeight:500, color:ACC, margin:"16px 0 32px",
                letterSpacing:"-0.03em", lineHeight:1 }}>{fmt(balance)}</div>
              <Btn v="dark" onClick={()=>setScreen(null)}>Done</Btn>
            </div>
          )}
        </div>
      )}

      {/* ── TX HISTORY ── */}
      {screen==="history"&&(
        <div className="fi" style={{ maxWidth:520 }}>
          <BackBtn onClick={()=>setScreen(null)}/>
          <h1 style={{ ...H1, marginBottom:28 }}>Transaction history</h1>
          <div style={{ background:"#fff", border:`1px solid ${N[200]}`, borderRadius:12, overflow:"hidden" }}>
            {txs.map((tx,i)=>(
              <div key={tx.id} style={{ display:"flex", alignItems:"center", gap:12, padding:"14px 20px",
                borderBottom:(i<txs.length-1)?`1px solid ${N[100]}`:"none" }} className="tx-row">
                <div style={{ width:30, height:30, borderRadius:8, flexShrink:0,
                  background:tx.type==="credit"?ACC_BG:tx.type==="cancel"?N[100]:RED_LT,
                  display:"flex", alignItems:"center", justifyContent:"center" }}>
                  <Ico name={tx.type==="credit"?"up":tx.type==="cancel"?"history":"down"} size={14} color={tx.type==="credit"?ACC:tx.type==="cancel"?N[600]:RED}/>
                </div>
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:13.5, fontWeight:400, color:N[900] }}>{tx.desc}</div>
                  <div style={{ fontSize:11.5, fontWeight:400, color:N[600], marginTop:1 }}>{tx.date}</div>
                </div>
                <div style={{ fontSize:14, fontWeight:500, color:tx.type==="credit"?ACC:tx.type==="cancel"?N[600]:RED }}>
                  {tx.type==="credit"?"+":tx.type==="cancel"?"—":"-"}{tx.type==="cancel"?"no refund":fmt(tx.amount)}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── CLASSES ── */}
      {tab==="classes"&&!screen&&(
        <div className="fi">
          <div style={{ marginBottom:32 }}>
            <h1 style={H1}>Classes</h1>
            <p style={{ fontSize:13.5, fontWeight:400, color:N[600], marginTop:6 }}>Sorted by availability.</p>
          </div>
          {/* ── Filter button + dropdown ── */}
          <div style={{ position:"relative", marginBottom:28 }}>
            <div style={{ display:"flex", alignItems:"center", gap:8 }}>
              <button onClick={()=>setFilterOpen(o=>!o)} style={{
                display:"inline-flex", alignItems:"center", gap:7,
                padding:"7px 16px", borderRadius:8, cursor:"pointer",
                border:`1px solid ${filterOpen||activeFilters>0?N[900]:N[300]}`,
                background:filterOpen||activeFilters>0?N[900]:"#fff",
                color:filterOpen||activeFilters>0?"#fff":N[700],
                fontFamily:"'Plus Jakarta Sans',sans-serif",
                fontSize:13, fontWeight:500, transition:"all .12s" }}>
                <SlidersHorizontal size={14} color={filterOpen||activeFilters>0?"#fff":N[600]} strokeWidth={1.4}/>
                Filter
                {activeFilters>0&&(
                  <span style={{ background:"#fff", color:N[900], borderRadius:"50%",
                    width:16, height:16, fontSize:10, fontWeight:500,
                    display:"inline-flex", alignItems:"center", justifyContent:"center" }}>
                    {activeFilters}
                  </span>
                )}
              </button>
              {activeFilters>0&&(
                <button onClick={()=>{setSubj("All");setFLevel("All");setFDay("All");setFAge("All");setFLoc("All");}}
                  style={{ fontSize:12, fontWeight:400, color:N[600], background:"none",
                    border:"none", cursor:"pointer", fontFamily:"'Plus Jakarta Sans',sans-serif",
                    textDecoration:"underline", padding:0 }}>
                  Clear all
                </button>
              )}
            </div>

            {filterOpen&&(
              <div style={{ position:"absolute", top:"calc(100% + 8px)", left:0, zIndex:50,
                background:"#fff", border:`1px solid ${N[200]}`, borderRadius:12,
                boxShadow:"0 8px 32px rgba(0,0,0,.10)", padding:"20px 22px", minWidth:320 }}>

                <div style={{ marginBottom:18 }}>
                  <Lbl>Subject</Lbl>
                  <div style={{ display:"flex", flexWrap:"wrap", gap:6 }}>
                    {["All","Phonics","Storytelling","Public Speaking","French","Math","Science & STEM","Fine Art","Writing","Test Prep"].map(s=>(
                      <button key={s} onClick={()=>setSubj(s)} className="pill" style={{
                        padding:"4px 12px", borderRadius:20, cursor:"pointer",
                        fontFamily:"'Plus Jakarta Sans',sans-serif",
                        border:`1px solid ${subj===s?N[900]:N[300]}`,
                        background:subj===s?N[900]:"#fff",
                        color:subj===s?"#fff":N[700],
                        fontSize:12, fontWeight:subj===s?500:400 }}>
                        {s==="All"?"All subjects":s}
                      </button>
                    ))}
                  </div>
                </div>

                <div style={{ marginBottom:18 }}>
                  <Lbl>Age group</Lbl>
                  <div style={{ display:"flex", gap:6, flexWrap:"wrap" }}>
                    {[["All","All ages"],["3-6","Ages 3–6"],["6-9","Ages 6–9"],["9-13","Ages 9–13"]].map(([v,l])=>(
                      <button key={v} onClick={()=>setFAge(v)} className="pill" style={{
                        padding:"4px 12px", borderRadius:20, cursor:"pointer",
                        fontFamily:"'Plus Jakarta Sans',sans-serif",
                        border:`1px solid ${fAge===v?N[900]:N[300]}`,
                        background:fAge===v?N[900]:"#fff",
                        color:fAge===v?"#fff":N[700],
                        fontSize:12, fontWeight:fAge===v?500:400 }}>{l}
                      </button>
                    ))}
                  </div>
                </div>

                <div style={{ marginBottom:18 }}>
                  <Lbl>Level</Lbl>
                  <div style={{ display:"flex", gap:6 }}>
                    {["All","Newbie","Beginner","Intermediate","Advanced"].map(l=>(
                      <button key={l} onClick={()=>setFLevel(l)} className="pill" style={{
                        padding:"4px 12px", borderRadius:20, cursor:"pointer",
                        fontFamily:"'Plus Jakarta Sans',sans-serif",
                        border:`1px solid ${fLevel===l?N[900]:N[300]}`,
                        background:fLevel===l?N[900]:"#fff",
                        color:fLevel===l?"#fff":N[700],
                        fontSize:12, fontWeight:fLevel===l?500:400 }}>
                        {l==="All"?"All levels":l}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <Lbl>Day</Lbl>
                  <div style={{ display:"flex", flexWrap:"wrap", gap:6 }}>
                    {["All","Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map(d=>(
                      <button key={d} onClick={()=>setFDay(d==="All"?"All":d)} className="pill" style={{
                        padding:"4px 12px", borderRadius:20, cursor:"pointer",
                        fontFamily:"'Plus Jakarta Sans',sans-serif",
                        border:`1px solid ${fDay===(d==="All"?"All":d)?N[900]:N[300]}`,
                        background:fDay===(d==="All"?"All":d)?N[900]:"#fff",
                        color:fDay===(d==="All"?"All":d)?"#fff":N[700],
                        fontSize:12, fontWeight:fDay===(d==="All"?"All":d)?500:400 }}>
                        {d==="All"?"Any day":d}
                      </button>
                    ))}
                  </div>
                </div>

                <div style={{ marginTop:16 }}>
                  <Lbl>Location</Lbl>
                  <div style={{ display:"flex", gap:6 }}>
                    {[["All","All locations"],["Vancouver","Vancouver"],["Richmond","Richmond"]].map(([v,l])=>(
                      <button key={v} onClick={()=>setFLoc(v)} className="pill" style={{
                        padding:"4px 12px", borderRadius:20, cursor:"pointer",
                        fontFamily:"'Plus Jakarta Sans',sans-serif",
                        border:`1px solid ${fLoc===v?N[900]:N[300]}`,
                        background:fLoc===v?N[900]:"#fff",
                        color:fLoc===v?"#fff":N[700],
                        fontSize:12, fontWeight:fLoc===v?500:400 }}>{l}
                      </button>
                    ))}
                  </div>
                </div>
                <div style={{ marginTop:16, paddingTop:16, borderTop:`1px solid ${N[100]}`, textAlign:"right" }}>
                  <Btn sm v="dark" onClick={()=>setFilterOpen(false)}>Done</Btn>
                </div>
              </div>
            )}
          </div>

          {sorted.length===0?(
            <div style={{ textAlign:"center", padding:"60px 20px", color:N[600] }}>
              <div style={{ fontSize:14, fontWeight:400 }}>No classes match your filters.</div>
              <button onClick={()=>{setSubj("All");setFLevel("All");setFDay("All");setFAge("All");setFLoc("All");}}
                style={{ marginTop:10, fontSize:13, color:ACC, background:"none", border:"none",
                  cursor:"pointer", fontFamily:"'Plus Jakarta Sans',sans-serif", textDecoration:"underline" }}>
                Clear filters
              </button>
            </div>
          ):(
            <>
              {/* ── Available classes ── */}
              {availableClasses.length>0&&(
                <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, marginBottom: fullClasses.length>0?40:0 }} className="class-grid">
                  {availableClasses.map((c,i)=>{
                    const st = stFor(c);
                    return (
                      <div key={c.id} className="fi" style={{ background:"#fff", border:`1px solid ${N[200]}`,
                        borderRadius:12, padding:"20px 22px", animationDelay:`${i*.04}s`,
                        display:"flex", flexDirection:"column" }}>
                        <div style={{ flex:1 }}>
                          <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between", gap:8, marginBottom:8 }}>
                            <div style={{ flex:1 }}>
                              <div style={{ fontSize:14.5, fontWeight:500, color:N[900], lineHeight:1.35, marginBottom:4 }}>{c.name}</div>
                              <div style={{ display:"flex", alignItems:"center", gap:6, flexWrap:"wrap" }}>
                                <span style={{ fontSize:11, fontWeight:400, color:N[600], background:N[100], borderRadius:4, padding:"1px 7px" }}>{c.location}</span>
                                <span style={{ fontSize:11, fontWeight:400, color:N[600] }}>{c.teacher} · Gr {c.gradeMin}–{c.gradeMax}</span>
                              </div>
                            </div>
                            <div style={{ textAlign:"right", flexShrink:0 }}>
                              <div style={{ fontSize:15, fontWeight:500, color:N[900] }}>{fmt(c.price)}</div>
                              <div style={{ fontSize:10.5, fontWeight:400, color:N[600] }}>/ session</div>
                            <div style={{ fontSize:10.5, fontWeight:400, color:ACC, marginTop:2 }}>{fmt(c.price*c.semesterWeeks*c.sessionsPerWeek)} sem.</div>
                            </div>
                          </div>
                          <div style={{ fontSize:12.5, fontWeight:400, color:N[700], marginBottom:6 }}>{c.days} · {c.time}</div>
                          <div style={{ fontSize:11.5, fontWeight:400, color:N[600], marginBottom:10 }}>{c.semester} · {c.semesterWeeks} weeks</div>
                          <div style={{ display:"flex", alignItems:"center", gap:6, marginBottom:6 }}>
                            <div style={{ width:5, height:5, borderRadius:"50%", background:st.dot, flexShrink:0 }}/>
                            <span style={{ fontSize:12, fontWeight:400, color:st.color }}>{st.label}</span>
                            <span style={{ fontSize:11.5, fontWeight:400, color:N[600], marginLeft:"auto" }}>
                              {c.capacity-c.enrolled} left
                            </span>
                          </div>
                          <CapBar enrolled={c.enrolled} capacity={c.capacity}/>
                        </div>
                        <div style={{ display:"flex", gap:7, marginTop:18 }}>
                          <Btn sm v="ghost" onClick={()=>{}}>Preview</Btn>
                          <Btn sm v="lime" onClick={()=>{setBooking(c);setBookStep(1);setScreen("booking");}}>Enrol</Btn>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* ── Full classes ── */}
              {fullClasses.length>0&&(
                <>
                  <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:16 }}>
                    <div style={{ height:1, flex:1, background:N[200] }}/>
                    <div style={{ fontSize:12, fontWeight:400, color:N[500], whiteSpace:"nowrap" }}>
                      These classes are full — join the waitlist to be notified when a spot opens
                    </div>
                    <div style={{ height:1, flex:1, background:N[200] }}/>
                  </div>
                  <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }} className="class-grid">
                    {fullClasses.map((c,i)=>{
                      const st = stFor(c);
                      return (
                        <div key={c.id} className="fi" style={{ background:N[50], border:`1px solid ${N[200]}`,
                          borderRadius:12, padding:"20px 22px", animationDelay:`${i*.04}s`,
                          display:"flex", flexDirection:"column", opacity:0.85 }}>
                          <div style={{ flex:1 }}>
                            <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between", gap:8, marginBottom:8 }}>
                              <div style={{ flex:1 }}>
                                <div style={{ fontSize:14.5, fontWeight:500, color:N[700], lineHeight:1.35, marginBottom:4 }}>{c.name}</div>
                                <div style={{ display:"flex", alignItems:"center", gap:6, flexWrap:"wrap" }}>
                                  <span style={{ fontSize:11, fontWeight:400, color:N[500], background:N[100], borderRadius:4, padding:"1px 7px" }}>{c.location}</span>
                                  <span style={{ fontSize:11, fontWeight:400, color:N[500] }}>{c.teacher} · Gr {c.gradeMin}–{c.gradeMax}</span>
                                </div>
                              </div>
                              <div style={{ textAlign:"right", flexShrink:0 }}>
                                <div style={{ fontSize:15, fontWeight:500, color:N[700] }}>{fmt(c.price)}</div>
                                <div style={{ fontSize:10.5, fontWeight:400, color:N[500] }}>/ session</div>
                              </div>
                            </div>
                            <div style={{ fontSize:12.5, fontWeight:400, color:N[600], marginBottom:6 }}>{c.days} · {c.time}</div>
                            <div style={{ fontSize:11.5, fontWeight:400, color:N[500], marginBottom:10 }}>{c.semester} · {c.semesterWeeks} weeks</div>
                            <div style={{ display:"flex", alignItems:"center", gap:6, marginBottom:6 }}>
                              <div style={{ width:5, height:5, borderRadius:"50%", background:RED, flexShrink:0 }}/>
                              <span style={{ fontSize:12, fontWeight:400, color:RED }}>Class full</span>
                            </div>
                            <CapBar enrolled={c.enrolled} capacity={c.capacity}/>
                          </div>
                          <div style={{ display:"flex", gap:7, marginTop:18 }}>
                            <Btn sm v="ghost" onClick={()=>{}}>Preview</Btn>
                            <Btn sm v="ghost" onClick={()=>showToast("Added to waitlist!")}>Join waitlist</Btn>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </>
              )}
            </>
          )}
        </div>
      )}

      {/* ── BOOKING ── */}
      {screen==="booking"&&booking&&(()=>{
        const totalSessions = booking.semesterWeeks * booking.sessionsPerWeek;
        const weeksLeft = booking.weeksRemaining || booking.semesterWeeks;
        const sessionsLeft = weeksLeft * booking.sessionsPerWeek;
        const prorated = sessionsLeft < totalSessions;
        const totalCost = booking.price * sessionsLeft;
        return (
        <div className="fi" style={{ maxWidth:560, margin:"0 auto" }}>
          <BackBtn onClick={()=>setScreen(null)} label="All classes"/>
          {/* Class summary card */}
          <div style={{ background:N[50], border:`1px solid ${N[200]}`, borderRadius:12,
            padding:"16px 20px", marginBottom:28 }}>
            <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between", gap:8 }}>
              <div>
                <div style={{ fontSize:15, fontWeight:500, color:N[900], marginBottom:3 }}>{booking.name}</div>
                <div style={{ fontSize:12, fontWeight:400, color:N[600] }}>{booking.days} · {booking.time}</div>
                <div style={{ fontSize:12, fontWeight:400, color:N[600], marginTop:2 }}>{booking.location} · {booking.level}</div>
              </div>
              <span style={{ fontSize:11, background:N[200], color:N[700], borderRadius:4, padding:"2px 8px", fontWeight:400, whiteSpace:"nowrap" }}>{booking.semester}</span>
            </div>
          </div>
          {/* Steps */}
          <div style={{ display:"flex", alignItems:"center", gap:9, marginBottom:28 }} className="steps">
            {["Select child","Review & confirm"].map((label,i)=>(
              <div key={i} style={{ display:"flex", alignItems:"center", gap:7 }}>
                <div style={{ width:20, height:20, borderRadius:"50%", flexShrink:0,
                  background:bookStep>i+1?ACC:bookStep===i+1?N[900]:N[200],
                  display:"flex", alignItems:"center", justifyContent:"center",
                  fontSize:9.5, fontWeight:500, color:bookStep>=i+1?"#fff":N[600] }}>
                  {bookStep>i+1?<Check size={10} color="#fff" strokeWidth={2.5}/>:i+1}
                </div>
                <span style={{ fontSize:12.5, fontWeight:bookStep===i+1?500:400,
                  color:bookStep===i+1?N[900]:N[600] }}>{label}</span>
                {(i<1)&&<div style={{ width:16, height:1, background:N[200], marginLeft:4 }}/>}
              </div>
            ))}
          </div>
          {/* Step 1: select child */}
          {bookStep===1&&STUDENTS.slice(0,2).map(s=>(
            <button key={s.id} className="tile" onClick={()=>setBookStep(2)} style={{
              width:"100%", textAlign:"left", background:"#fff", border:`1px solid ${N[200]}`,
              borderRadius:12, padding:"14px 18px", marginBottom:8, cursor:"pointer",
              fontFamily:"'Plus Jakarta Sans',sans-serif", display:"flex", alignItems:"center", gap:12 }}>
              <Av initials={s.av} color={s.color} size={38}/>
              <div style={{ flex:1 }}>
                <div style={{ fontSize:14, fontWeight:400, color:N[900] }}>{s.name}</div>
                <div style={{ fontSize:12, fontWeight:400, color:N[600] }}>Age {s.age} · {s.grade}</div>
              </div>
              <Ico name="chevron" size={14} color={N[600]}/>
            </button>
          ))}
          {/* Step 2: semester cost breakdown */}
          {bookStep===2&&(<>
            {prorated&&(
              <div style={{ background:AMB_LT, border:`1px solid #fde68a`, borderRadius:8,
                padding:"10px 14px", fontSize:12.5, fontWeight:400, color:AMB, marginBottom:14 }}>
                Joining mid-semester — prorated to <strong style={{ fontWeight:500 }}>{sessionsLeft} sessions</strong> ({weeksLeft} weeks remaining)
              </div>
            )}
            <div style={{ background:N[50], borderRadius:12, padding:"18px 20px", marginBottom:16 }}>
              <Lbl>Semester enrollment</Lbl>
              <div style={{ display:"flex", justifyContent:"space-between", fontSize:13, color:N[600], marginBottom:5 }}>
                <span>{booking.semester}</span>
                <span>{totalSessions} sessions total</span>
              </div>
              {prorated&&<div style={{ display:"flex", justifyContent:"space-between", fontSize:13, color:AMB, marginBottom:5 }}>
                <span>Prorated (joining week {booking.semesterWeeks - weeksLeft + 1})</span>
                <span>{sessionsLeft} sessions</span>
              </div>}
              <div style={{ display:"flex", justifyContent:"space-between", fontSize:13, color:N[600], marginBottom:5 }}>
                <span>Rate per session</span><span>{fmt(booking.price)}</span>
              </div>
              <div style={{ height:1, background:N[200], margin:"10px 0" }}/>
              <div style={{ display:"flex", justifyContent:"space-between", fontSize:15, fontWeight:500 }}>
                <span style={{ color:N[900] }}>Semester total</span>
                <span style={{ color:N[900] }}>{fmt(totalCost)}</span>
              </div>
              <div style={{ display:"flex", justifyContent:"space-between", fontSize:13, color:N[600], marginTop:6 }}>
                <span>Wallet balance</span><span>{fmt(balance)}</span>
              </div>
              <div style={{ height:1, background:N[200], margin:"10px 0" }}/>
              <div style={{ display:"flex", justifyContent:"space-between", fontSize:14, fontWeight:500 }}>
                <span style={{ color:N[900] }}>Balance after</span>
                <span style={{ color:(balance-totalCost<0)?RED:ACC }}>{fmt(balance-totalCost)}</span>
              </div>
            </div>
            {(balance<totalCost)&&(
              <div style={{ background:RED_LT, border:"1px solid #fca5a5", borderRadius:8,
                padding:"10px 14px", fontSize:12.5, fontWeight:400, color:RED, marginBottom:14 }}>
                Insufficient balance — please top up {fmt(totalCost-balance)} more before enrolling
              </div>
            )}
            <Btn full v="dark" disabled={(balance<totalCost)}
              onClick={()=>{bookClass(booking.id,totalCost);setBookStep(3);showToast("Enrolled!");}}>
              Confirm semester enrollment · {fmt(totalCost)}
            </Btn>
          </>)}
          {bookStep===3&&(
            <div style={{ textAlign:"center", padding:"52px 0" }}>
              <div style={{ width:56, height:56, borderRadius:"50%", background:ACC_BG,
                border:`1.5px solid ${ACC}`, display:"flex", alignItems:"center", justifyContent:"center",
                margin:"0 auto 20px" }}>
                <Ico name="check" size={26} color={ACC}/>
              </div>
              <h2 style={{ ...H2, marginBottom:6 }}>You're enrolled!</h2>
              <p style={{ fontSize:13.5, fontWeight:400, color:N[600], marginBottom:4 }}>{booking.name}</p>
              <p style={{ fontSize:13, fontWeight:400, color:N[600], marginBottom:28 }}>{booking.semester} · {sessionsLeft} sessions</p>
              <Btn v="dark" onClick={()=>{setScreen(null);setTab("home");}}>Back to home</Btn>
            </div>
          )}
        </div>
        );
      })()}
      {/* ── CANCEL CONFIRMATION MODAL ── */}
      {cancelModal&&(()=>{
        const cls = CLASSES.find(c=>c.id===cancelModal.classId);
        const stu = STUDENTS.find(s=>s.id===cancelModal.studentId);
        const enr = enrollments.find(e=>e.studentId===cancelModal.studentId&&e.classId===cancelModal.classId);
        const hoursElapsed = enr ? (Date.now()-enr.enrolledAt)/3600000 : 999;
        const eligible = hoursElapsed > 48;
        const sessLeft = (stu.weeksRemaining||cls.semesterWeeks) * cls.sessionsPerWeek;
        const refundAmt = cls.price * sessLeft;
        return (
          <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.35)", zIndex:200,
            display:"flex", alignItems:"center", justifyContent:"center", padding:20 }}>
            <div style={{ background:"#fff", borderRadius:16, padding:"28px 28px 24px",
              maxWidth:420, width:"100%", boxShadow:"0 8px 40px rgba(0,0,0,0.14)" }}>
              <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between", marginBottom:20 }}>
                <div>
                  <div style={{ fontSize:16, fontWeight:500, color:N[900], marginBottom:3 }}>Cancel enrollment</div>
                  <div style={{ fontSize:13, fontWeight:400, color:N[600] }}>{stu.name} · {cls.name}</div>
                </div>
                <button onClick={()=>setCancelModal(null)}
                  style={{ background:"none", border:"none", cursor:"pointer", padding:2 }}>
                  <X size={18} color={N[500]} strokeWidth={1.5}/>
                </button>
              </div>
              <div style={{ background:N[50], border:`1px solid ${N[200]}`, borderRadius:10,
                padding:"14px 16px", marginBottom:16 }}>
                <div style={{ fontSize:13.5, fontWeight:500, color:N[900], marginBottom:4 }}>{cls.name}</div>
                <div style={{ fontSize:12, fontWeight:400, color:N[600] }}>{cls.days} · {cls.time} · {cls.location}</div>
                <div style={{ fontSize:12, fontWeight:400, color:N[600], marginTop:2 }}>{cls.semester} · {sessLeft} sessions remaining</div>
              </div>
              {eligible?(
                <div style={{ background:ACC_BG, border:`1px solid ${ACC_BD}`, borderRadius:8,
                  padding:"12px 14px", marginBottom:20 }}>
                  <div style={{ fontSize:13, fontWeight:500, color:ACC, marginBottom:3, display:"flex", alignItems:"center", gap:6 }}>
                    <CheckCircle size={14} color={ACC} strokeWidth={1.5} style={{display:"block"}}/>
                    Full refund · {fmt(refundAmt)}
                  </div>
                  <div style={{ fontSize:12, fontWeight:400, color:N[700], lineHeight:1.6 }}>
                    Enrolled more than 48 hours ago. <strong style={{fontWeight:500}}>{fmt(refundAmt)}</strong> will be returned to your wallet immediately.
                  </div>
                </div>
              ):(
                <div style={{ background:AMB_LT, border:`1px solid #fde68a`, borderRadius:8,
                  padding:"12px 14px", marginBottom:20 }}>
                  <div style={{ fontSize:13, fontWeight:500, color:AMB, marginBottom:3, display:"flex", alignItems:"center", gap:6 }}>
                    <AlertTriangle size={14} color={AMB} strokeWidth={1.5} style={{display:"block"}}/>
                    No refund available
                  </div>
                  <div style={{ fontSize:12, fontWeight:400, color:N[700], lineHeight:1.6 }}>
                    Enrolled less than 48 hours ago. Cancellations within 48 hours are not eligible for a refund. <strong style={{fontWeight:500}}>{fmt(refundAmt)}</strong> will not be returned.
                  </div>
                </div>
              )}
              <div style={{ fontSize:11.5, fontWeight:400, color:N[600], lineHeight:1.6, marginBottom:20 }}>
                {stu.name.split(" ")[0]}'s spot will be released and may be filled by another student. This cannot be undone.
              </div>
              <div style={{ display:"flex", gap:8 }}>
                {[
                  { label:"Keep enrollment", action:()=>setCancelModal(null), bg:"#fff", fg:N[700], border:`1px solid ${N[300]}` },
                  { label:"Confirm", action:()=>{
                      const result = cancelEnrollment(cancelModal.studentId, cancelModal.classId);
                      setCancelResult({...result, refundAmt, className:cls.name, studentName:stu.name.split(" ")[0]});
                      setCancelModal(null);
                      setChild(s=>s ? {...s, classIds: s.classIds.filter(id=>id!==cancelModal.classId)} : s);
                    }, bg:RED, fg:"#fff", border:"none" },
                ].map(b=>(
                  <button key={b.label} onClick={b.action}
                    style={{ flex:1, padding:"9px 0", borderRadius:8, cursor:"pointer",
                      background:b.bg, color:b.fg, border:b.border,
                      fontWeight:500, fontSize:13.5, fontFamily:"'Plus Jakarta Sans',sans-serif",
                      transition:"all .12s" }}>
                    {b.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        );
      })()}

      {/* ── CANCEL RESULT MODAL ── */}
      {cancelResult&&(
        <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.35)", zIndex:200,
          display:"flex", alignItems:"center", justifyContent:"center", padding:20 }}>
          <div style={{ background:"#fff", borderRadius:16, padding:"36px 28px 28px",
            maxWidth:380, width:"100%", textAlign:"center", boxShadow:"0 8px 40px rgba(0,0,0,0.14)" }}>
            <div style={{ width:52, height:52, borderRadius:"50%",
              background:cancelResult.eligible?ACC_BG:AMB_LT,
              border:`1.5px solid ${cancelResult.eligible?ACC_BD:"#fde68a"}`,
              display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 18px" }}>
              {cancelResult.eligible
                ? <CheckCircle size={24} color={ACC} strokeWidth={1.5}/>
                : <AlertTriangle size={24} color={AMB} strokeWidth={1.5}/>}
            </div>
            <div style={{ fontSize:17, fontWeight:500, color:N[900], marginBottom:6 }}>Enrollment cancelled</div>
            <div style={{ fontSize:13.5, fontWeight:400, color:N[600], lineHeight:1.7, marginBottom:20 }}>
              {cancelResult.eligible
                ? <><strong style={{fontWeight:500,color:ACC}}>{fmt(cancelResult.refundAmt)}</strong> has been returned to your wallet.</>
                : <>No refund was issued — the cancellation was within 48 hours of enrollment.</>
              }
            </div>
            <Btn v="dark" onClick={()=>setCancelResult(null)}>Done</Btn>
          </div>
        </div>
      )}
    </Shell>
  );
}

/* ═══════════════════════════════════════════
   TEACHER VIEW
═══════════════════════════════════════════ */
