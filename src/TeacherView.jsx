import { useState } from "react";
import {
  AlertTriangle,
  Bell,
  Check,
  Globe,
  Info,
  Lock,
  Trash2,
  Upload,
  User,
} from "lucide-react";
import { N, L, ACC, ACC_BG, ACC_BD, ACC_MID, RED, RED_LT, AMB, AMB_LT, H1, H2, TOAST_S } from "./constants/theme";
import { CSS } from "./constants/styles";
import { CLASSES, STUDENTS, UPCOMING } from "./data";
import { fmt, pct, sortC, stFor } from "./utils";
import { Ico, Av, CapBar, Hr, Lbl, Btn, BackBtn, DateBadge, Tile } from "./components/ui";
import { Shell } from "./components/layout/Shell";

export function TeacherView({ notes, setNotes, classUpdates, addClassUpdate }) {
  const [tab,setTab]           = useState("schedule");
  const [student,setStudent]   = useState(null);
  const [noteType,setNoteType] = useState("private");
  const [noteText,setNoteText] = useState("");
  const [filter,setFilter]     = useState("all");
  const [updateText,setUpdateText] = useState("");
  const [updatePhoto,setUpdatePhoto] = useState(null);
  const [updateClassId,setUpdateClassId] = useState(null);
  const [confirmDelete,setConfirmDelete] = useState(null); // {sid, nid, text}
  const [attClass,setAttClass] = useState(null);
  const [attendance,setAttendance] = useState({}); // {classId_sessionDate: {studentId: 'present'|'absent'|'late'}}
  const [attSession,setAttSession] = useState("Mar 10");

  const nav = [
    { id:"schedule",   label:"Schedule",   icon:"calendar" },
    { id:"attendance", label:"Attendance", icon:"check"    },
    { id:"students",   label:"Students",   icon:"classes"  },
  ];
  const mine     = CLASSES.filter(c=>c.teacher==="Ms. Sarah");
  const addNote  = ()=>{if(!noteText.trim())return;setNotes(p=>({...p,[student.id]:[{id:Date.now(),type:noteType,text:noteText.trim(),date:"Mar 4"},...(p[student.id]||[])]}));setNoteText("");};
  const delNote  = (sid,nid)=>setNotes(p=>({...p,[sid]:p[sid].filter(x=>x.id!==nid)}));
  const filtered = (student?(notes[student.id]||[]):[]).filter(n=>filter==="all"||n.type===filter);

  const handleTeacherNav = t => { setTab(t); setStudent(null); };

  return (
    <Shell navItems={nav} activeNav={tab} onNav={handleTeacherNav}
      rightSlot={null}>

      {tab==="schedule"&&(
        <div className="fi">
          <h1 style={{ ...H1, marginBottom:6 }}>Schedule</h1>
          <p style={{ fontSize:13.5, fontWeight:400, color:N[600], marginBottom:32 }}>{mine.length} active classes this week</p>
          <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
            {mine.map((cls,i)=>{
              const cs = STUDENTS.filter(s=>s.classIds.includes(cls.id));
              const updates = classUpdates[cls.id]||[];
              const isPosting = updateClassId===cls.id;
              return (
                <div key={cls.id} className="fi" style={{ background:"#fff", border:`1px solid ${N[200]}`,
                  borderRadius:12, padding:"20px 22px", animationDelay:`${i*.05}s` }}>

                  {/* Class header */}
                  <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between", marginBottom:12 }}>
                    <div>
                      <div style={{ fontSize:14.5, fontWeight:500, color:N[900], marginBottom:3 }}>{cls.name}</div>
                      <div style={{ fontSize:12, fontWeight:400, color:N[600] }}>{cls.days} · {cls.time} · {cls.level}</div>
                    </div>
                    <span style={{ fontSize:11.5, fontWeight:500, color:ACC,
                      background:ACC_BG, borderRadius:20, padding:"2px 10px", whiteSpace:"nowrap" }}>
                      {cls.enrolled}/{cls.capacity}
                    </span>
                  </div>

                  {/* Students + Take attendance */}
                  <Lbl>Students</Lbl>
                  <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between", gap:12, marginBottom:16 }}>
                    <div style={{ display:"flex", gap:6, flexWrap:"wrap", flex:1 }}>
                      {cs.map(s=>(
                        <button key={s.id} className="pill"
                          onClick={()=>{setStudent(s);setNoteText("");setFilter("all");setTab("students");}} style={{
                          display:"flex", alignItems:"center", gap:5, padding:"4px 9px 4px 5px",
                          background:N[50], border:`1px solid ${N[200]}`, borderRadius:20,
                          cursor:"pointer", fontFamily:"'Plus Jakarta Sans',sans-serif" }}>
                          <Av initials={s.av} color={s.color} size={18}/>
                          <span style={{ fontSize:12, fontWeight:400, color:N[700] }}>{s.name.split(" ")[0]}</span>
                        </button>
                      ))}
                    </div>
                    <button onClick={()=>{setTab("attendance");setAttClass(cls);setAttSession("Mar 10");}} style={{
                      display:"inline-flex", alignItems:"center", gap:5, flexShrink:0,
                      fontSize:12, fontWeight:500, color:N[700],
                      background:N[50], border:`1px solid ${N[200]}`,
                      borderRadius:6, padding:"5px 12px", cursor:"pointer",
                      fontFamily:"'Plus Jakarta Sans',sans-serif", transition:"all .12s" }}>
                      <Check size={12} color={N[600]} strokeWidth={2}/>
                      Take attendance
                    </button>
                  </div>

                  <div style={{ height:1, background:N[100], margin:"0 0 14px" }}/>

                  {/* Class update section */}
                  <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:isPosting?12:0 }}>
                    <div style={{ display:"flex", alignItems:"center", gap:6 }}>
                      <span style={{ fontSize:12, fontWeight:500, color:N[700], display:"inline-flex", alignItems:"center" }}><Bell size={12} color="currentColor" strokeWidth={1.4} style={{display:"inline-block",verticalAlign:"middle",marginRight:4}}/>Class update</span>
                      {updates.length>0&&(
                        <span style={{ fontSize:11, fontWeight:400, color:N[600], background:N[100],
                          borderRadius:4, padding:"1px 7px" }}>{updates.length} posted</span>
                      )}
                    </div>
                    {!isPosting&&(
                      <button onClick={()=>{setUpdateClassId(cls.id);setUpdateText("");}} style={{
                        fontSize:12, fontWeight:500, color:ACC, background:ACC_BG,
                        border:`1px solid ${ACC_BD}`, borderRadius:6, padding:"4px 12px",
                        cursor:"pointer", fontFamily:"'Plus Jakarta Sans',sans-serif" }}>
                        + Post update
                      </button>
                    )}
                  </div>

                  {isPosting&&(
                    <div>
                      <div style={{ background:ACC_BG, border:`1px solid ${ACC_BD}`,
                        borderRadius:8, padding:"8px 12px", marginBottom:8, fontSize:12, color:ACC, fontWeight:400, display:"flex", alignItems:"center" }}><Info size={12} color="currentColor" strokeWidth={1.4} style={{display:"inline-block",verticalAlign:"middle",marginRight:4}}/>All parents in this class will receive this update
                      </div>
                      <textarea value={updateText} onChange={e=>setUpdateText(e.target.value)} rows={3}
                        placeholder={`e.g. "Today we learned how to say fruits in French! We practiced 'pomme', 'banane', and 'fraise'…"`}
                        style={{ width:"100%", border:`1.5px solid ${ACC}`, borderRadius:8, padding:"10px 12px",
                          fontSize:13.5, fontWeight:400, color:N[900], resize:"vertical",
                          fontFamily:"'Plus Jakarta Sans',sans-serif", outline:"none",
                          marginBottom:10, boxSizing:"border-box", background:"#fff", lineHeight:1.6 }}/>
                      <div style={{ marginBottom:10 }}>
                        <label style={{ display:"inline-flex", alignItems:"center", gap:6,
                          padding:"5px 12px", borderRadius:6, border:`1px solid ${N[200]}`,
                          background:N[50], cursor:"pointer", fontSize:12, color:N[700],
                          fontFamily:"'Plus Jakarta Sans',sans-serif" }}>
                          <Upload size={13} color={N[600]} strokeWidth={1.4}/>
                          {updatePhoto?updatePhoto.name:"Attach photo (optional)"}
                          <input type="file" accept="image/*" style={{ display:"none" }}
                            onChange={e=>setUpdatePhoto(e.target.files[0]||null)}/>
                        </label>
                        {updatePhoto&&<button onClick={()=>setUpdatePhoto(null)} style={{ marginLeft:8, fontSize:12, color:N[500], background:"none", border:"none", cursor:"pointer" }}>&#215; Remove</button>}
                      </div>
                      <div style={{ display:"flex", gap:8 }}>
                        <Btn sm v="lime" disabled={!updateText.trim()}
                          onClick={()=>{addClassUpdate(cls.id,cls.teacher,updateText.trim(),updatePhoto?.name||null);setUpdateClassId(null);setUpdateText("");setUpdatePhoto(null);}}>
                          Post to all parents
                        </Btn>
                        <Btn sm v="ghost" onClick={()=>{setUpdateClassId(null);setUpdateText("");setUpdatePhoto(null);}}>Cancel</Btn>
                      </div>
                    </div>
                  )}

                  {/* Recent class updates */}
                  {!isPosting&&updates.length>0&&(
                    <div style={{ marginTop:10 }}>
                      {updates.slice(0,2).map(u=>(
                        <div key={u.id} style={{ background:N[50], borderLeft:`2px solid ${ACC}`,
                          borderRadius:"0 8px 8px 0", padding:"9px 12px", marginTop:7,
                          fontSize:12.5, fontWeight:400, color:N[700], lineHeight:1.55 }}>
                          <div style={{ fontSize:10.5, color:N[500], marginBottom:3 }}>{u.date} · Sent to all parents</div>
                          {u.text}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {tab==="students"&&!student&&(
        <div className="fi">
          <h1 style={{ ...H1, marginBottom:6 }}>Students</h1>
          <p style={{ fontSize:13.5, fontWeight:400, color:N[600], marginBottom:24 }}>Select a student to view their profile and add notes.</p>
          <div style={{ background:"#fff", border:`1px solid ${N[200]}`, borderRadius:12, overflow:"hidden" }}>
            {STUDENTS.map((s,i)=>{
              const sn = notes[s.id]||[];
              return (
                <button key={s.id} className="rowbtn" onClick={()=>{setStudent(s);setNoteText("");setFilter("all");}} style={{
                  display:"flex", alignItems:"center", width:"100%", textAlign:"left",
                  gap:12, padding:"14px 20px", background:"#fff", border:"none",
                  borderBottom:(i<STUDENTS.length-1)?`1px solid ${N[100]}`:"none",
                  cursor:"pointer", fontFamily:"'Plus Jakarta Sans',sans-serif" }}>
                  <Av initials={s.av} color={s.color} size={36}/>
                  <div style={{ flex:1 }}>
                    <div style={{ fontSize:13.5, fontWeight:500, color:N[900] }}>{s.name}</div>
                    <div style={{ fontSize:12, fontWeight:400, color:N[600], marginTop:1 }}>Age {s.age} · {s.grade}</div>
                  </div>
                  <div style={{ display:"flex", gap:5 }}>
                    {sn.filter(n=>n.type==="private").length>0&&(
                      <span style={{ fontSize:11, fontWeight:400, color:N[700], background:N[50], borderRadius:4, padding:"2px 7px" }}>
                        {sn.filter(n=>n.type==="private").length} private</span>)}
                    {sn.filter(n=>n.type==="shared").length>0&&(
                      <span style={{ fontSize:11, fontWeight:400, color:ACC, background:ACC_BG, borderRadius:4, padding:"2px 7px" }}>
                        {sn.filter(n=>n.type==="shared").length} shared</span>)}
                    {sn.length===0&&<span style={{ fontSize:12, fontWeight:400, color:N[600] }}>No notes</span>}
                  </div>
                  <Ico name="chevron" size={14} color={N[600]}/>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {tab==="students"&&student&&(
        <div className="fi">
          <BackBtn onClick={()=>setStudent(null)} label="All students"/>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 280px", gap:52, alignItems:"start" }}>
            <div>
              <div style={{ display:"flex", alignItems:"center", gap:14, marginBottom:32 }}>
                <Av initials={student.av} color={student.color} size={52}/>
                <div>
                  <h1 style={H1}>{student.name}</h1>
                  <p style={{ fontSize:13, fontWeight:400, color:N[600], marginTop:3 }}>Age {student.age} · {student.grade}</p>
                </div>
              </div>
              <div style={{ background:"#fff", border:`1px solid ${N[200]}`, borderRadius:12, padding:"20px", marginBottom:20 }}>
                <Lbl>Add update</Lbl>
                <div style={{ display:"flex", flexDirection:"column", gap:7, marginBottom:12 }}>
                  {[
                    { id:"private", icon:"lock", label:"Private note",           sub:"Only visible to you — learning needs, reminders, observations" },
                    { id:"shared",  icon:"person", label:"Share with this parent",  sub:`Sends directly to ${student.name.split(" ")[0]}'s parent` },
                  ].map(t=>(
                    <button key={t.id} onClick={()=>setNoteType(t.id)} style={{
                      padding:"10px 14px", borderRadius:8,
                      fontFamily:"'Plus Jakarta Sans',sans-serif", cursor:"pointer", textAlign:"left",
                      border:`1.5px solid ${noteType===t.id?(t.id==="private"?N[700]:ACC):N[200]}`,
                      background:noteType===t.id?(t.id==="private"?N[50]:ACC_BG):"#fff",
                      transition:"all .12s", display:"flex", alignItems:"flex-start", gap:10 }}>
                      <span style={{ width:20, height:20, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                      {t.icon==="lock"&&<Lock size={14} color={noteType==="private"?N[700]:N[500]} strokeWidth={1.4}/>}
                      {t.icon==="person"&&<User size={14} color={noteType==="shared"?ACC:N[500]} strokeWidth={1.4}/>}
                    </span>
                      <div>
                        <div style={{ fontSize:13, fontWeight:500,
                          color:noteType===t.id?(t.id==="private"?N[900]:ACC):N[700] }}>{t.label}</div>
                        <div style={{ fontSize:11.5, fontWeight:400, color:N[600], marginTop:2, lineHeight:1.4 }}>{t.sub}</div>
                      </div>
                      {noteType===t.id&&<span style={{ marginLeft:"auto", flexShrink:0 }}><Ico name="check" size={14} color={t.id==="private"?N[700]:ACC}/></span>}
                    </button>
                  ))}
                </div>
                <textarea value={noteText} onChange={e=>setNoteText(e.target.value)} rows={3}
                  placeholder={noteType==="private"
                    ?"Internal note — only you can see this…"
                    :`Write an update for ${student.name.split(" ")[0]}'s parent…`}
                  style={{ width:"100%", border:`1.5px solid ${N[200]}`, borderRadius:8, padding:"10px 12px",
                    fontSize:13.5, fontWeight:400, color:N[900], resize:"vertical",
                    fontFamily:"'Plus Jakarta Sans',sans-serif", outline:"none",
                    marginBottom:12, boxSizing:"border-box", background:N[50], lineHeight:1.6 }}/>
                <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
                  <span style={{ fontSize:12, fontWeight:400, color:N[600] }}>
                    {noteType==="shared"
                    ?<span style={{display:"inline-flex",alignItems:"center",gap:4}}><AlertTriangle size={12} color="currentColor" strokeWidth={1.4} style={{display:"inline-block",verticalAlign:"middle",marginRight:4}}/>{student.name.split(" ")[0]}'s parent will be notified</span>
                    :<span style={{display:"inline-flex",alignItems:"center",gap:4}}><AlertTriangle size={12} color="currentColor" strokeWidth={1.4} style={{display:"inline-block",verticalAlign:"middle",marginRight:4}}/>Not visible to parents</span>}
                  </span>
                  <Btn sm v={noteType==="private"?"dark":"lime"} onClick={addNote} disabled={!noteText.trim()}>
                    {noteType==="private"?"Save note":"Send update"}
                  </Btn>
                </div>
              </div>
              <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:12 }}>
                <Lbl><span>Note history</span></Lbl>
                <div style={{ display:"flex", gap:5 }}>
                  {["all","private","shared"].map(f=>(
                    <button key={f} onClick={()=>setFilter(f)} style={{
                      padding:"3px 11px", borderRadius:20, fontSize:11.5,
                      border:`1px solid ${filter===f?N[900]:N[300]}`,
                      background:filter===f?N[900]:"#fff",
                      color:filter===f?"#fff":N[700],
                      cursor:"pointer", fontFamily:"'Plus Jakarta Sans',sans-serif",
                      fontWeight:filter===f?500:400, transition:"all .12s" }}>
                      {f.charAt(0).toUpperCase()+f.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
              {filtered.length===0&&(
                <div style={{ textAlign:"center", padding:"28px", fontSize:13, fontWeight:400, color:N[600] }}>
                  No {filter==="all"?"":filter+" "}notes yet
                </div>
              )}
              {filtered.map(n=>(
                <div key={n.id} style={{ background:"#fff", border:`1px solid ${N[200]}`,
                  borderLeft:`2px solid ${n.type==="private"?N[500]:ACC}`,
                  borderRadius:"0 12px 12px 0", padding:"13px 14px", marginBottom:8 }}>
                  <div style={{ display:"flex", alignItems:"center", marginBottom:7 }}>
                    <span style={{ fontSize:11, fontWeight:500,
                      color:n.type==="private"?N[700]:ACC,
                      background:n.type==="private"?N[100]:ACC_BG,
                      borderRadius:4, padding:"2px 7px" }}>
                      {n.type==="private"
                      ?<span style={{display:"inline-flex",alignItems:"center",gap:3}}><Lock size={11} color={N[700]} strokeWidth={1.5}/>Private</span>
                      :<span style={{display:"inline-flex",alignItems:"center",gap:3}}><Globe size={11} color={ACC} strokeWidth={1.5}/>Shared</span>}
                    </span>
                    <span style={{ fontSize:11, fontWeight:400, color:N[600], marginLeft:"auto" }}>{n.date}</span>
                    <button onClick={()=>setConfirmDelete({sid:student.id,nid:n.id,text:n.text})}
                      style={{ background:"none", border:"none", cursor:"pointer", padding:"0 0 0 10px",
                        color:N[400], display:"flex", alignItems:"center", lineHeight:1 }}>
                      <Trash2 size={14} color={N[400]} strokeWidth={1.4}/>
                    </button>
                  </div>
                  <p style={{ fontSize:13.5, fontWeight:400, color:N[700], lineHeight:1.7, margin:0 }}>{n.text}</p>
                </div>
              ))}
            </div>
            <div className="fi" style={{ animationDelay:".08s" }}>
              <Lbl>Enrolled in</Lbl>
              {student.classIds.map(cid=>{
                const cls = CLASSES.find(c=>c.id===cid);
                return (
                  <div key={cid} style={{ background:"#fff", border:`1px solid ${N[200]}`,
                    borderLeft:`2px solid ${stFor(cls).dot}`, borderRadius:"0 12px 12px 0",
                    padding:"12px 14px", marginBottom:8 }}>
                    <div style={{ fontSize:13.5, fontWeight:500, color:N[900] }}>{cls.name}</div>
                    <div style={{ fontSize:12, fontWeight:400, color:N[600], marginTop:2 }}>{cls.days} · {cls.time}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
      {/* ── ATTENDANCE ── */}
      {tab==="attendance"&&(
        <div className="fi">
          <h1 style={{ ...H1, marginBottom:6 }}>Attendance</h1>
          <p style={{ fontSize:13.5, fontWeight:400, color:N[600], marginBottom:24 }}>Mark attendance for your classes.</p>
          {!attClass?(
            <>
              <Lbl>Select a class</Lbl>
              {mine.map((cls,i)=>{
                const cs = STUDENTS.filter(s=>s.classIds.includes(cls.id));
                const key = `${cls.id}_${attSession}`;
                const taken = attendance[key];
                const markedCount = taken ? Object.keys(taken).length : 0;
                return (
                  <button key={cls.id} className="rowbtn" onClick={()=>setAttClass(cls)} style={{
                    display:"flex", alignItems:"center", width:"100%", textAlign:"left",
                    gap:12, padding:"14px 20px", background:"#fff",
                    border:`1px solid ${N[200]}`, borderRadius:12, marginBottom:8,
                    cursor:"pointer", fontFamily:"'Plus Jakarta Sans',sans-serif" }}>
                    <div style={{ flex:1 }}>
                      <div style={{ fontSize:14, fontWeight:500, color:N[900] }}>{cls.name}</div>
                      <div style={{ fontSize:12, fontWeight:400, color:N[600], marginTop:2 }}>{cls.days} · {cls.time} · {cs.length} students</div>
                    </div>
                    {markedCount>0?(
                      <span style={{ fontSize:11.5, fontWeight:500, color:ACC, background:ACC_BG, borderRadius:4, padding:"2px 8px" }}>
                        {markedCount}/{cs.length} marked
                      </span>
                    ):(
                      <span style={{ fontSize:11.5, fontWeight:400, color:N[500], background:N[100], borderRadius:4, padding:"2px 8px" }}>Not taken</span>
                    )}
                    <Ico name="chevron" size={14} color={N[600]}/>
                  </button>
                );
              })}
            </>
          ):(()=>{
            const cs = STUDENTS.filter(s=>s.classIds.includes(attClass.id));
            const key = `${attClass.id}_${attSession}`;
            const taken = attendance[key]||{};
            const mark = (sid,status)=>setAttendance(p=>({...p,[key]:{...p[key],[sid]:status}}));
            const statColor = {"present":ACC,"absent":RED,"late":AMB};
            const statBg    = {"present":ACC_BG,"absent":RED_LT,"late":AMB_LT};
            return (
              <div>
                <BackBtn onClick={()=>setAttClass(null)} label="All classes"/>
                <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:20 }}>
                  <div>
                    <h2 style={{ ...H2, marginBottom:2 }}>{attClass.name}</h2>
                    <div style={{ fontSize:13, fontWeight:400, color:N[600] }}>{attClass.days} · {attClass.time}</div>
                  </div>
                  <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                    <span style={{ fontSize:12, fontWeight:400, color:N[600] }}>Session:</span>
                    <select value={attSession} onChange={e=>setAttSession(e.target.value)}
                      style={{ border:`1px solid ${N[200]}`, borderRadius:6, padding:"4px 8px",
                        fontSize:13, fontFamily:"'Plus Jakarta Sans',sans-serif", color:N[900], background:"#fff" }}>
                      {["Mar 10","Mar 12","Mar 17","Mar 19","Mar 24"].map(d=>(
                        <option key={d}>{d}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div style={{ background:"#fff", border:`1px solid ${N[200]}`, borderRadius:12, overflow:"hidden" }}>
                  {cs.map((s,i)=>{
                    const status = taken[s.id];
                    return (
                      <div key={s.id} style={{ display:"flex", alignItems:"center", gap:12, padding:"14px 20px",
                        borderBottom:(i<cs.length-1)?`1px solid ${N[100]}`:"none" }}>
                        <Av initials={s.av} color={s.color} size={34}/>
                        <div style={{ flex:1 }}>
                          <div style={{ fontSize:14, fontWeight:400, color:N[900] }}>{s.name}</div>
                          <div style={{ fontSize:12, fontWeight:400, color:N[600] }}>Age {s.age} · {s.grade}</div>
                        </div>
                        <div style={{ display:"flex", gap:6 }}>
                          {[["present","Present"],["late","Late"],["absent","Absent"]].map(([val,lbl])=>(
                            <button key={val} onClick={()=>mark(s.id,val)} style={{
                              padding:"5px 11px", borderRadius:6, cursor:"pointer", fontSize:12, fontWeight:status===val?500:400,
                              fontFamily:"'Plus Jakarta Sans',sans-serif", transition:"all .1s",
                              border:`1px solid ${status===val?statColor[val]:N[200]}`,
                              background:status===val?statBg[val]:"#fff",
                              color:status===val?statColor[val]:N[600] }}>{lbl}
                            </button>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div style={{ marginTop:16, display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                  <div style={{ fontSize:13, fontWeight:400, color:N[600] }}>
                    {Object.keys(taken).length} of {cs.length} marked
                    {Object.values(taken).filter(v=>v==="present").length>0&&` · ${Object.values(taken).filter(v=>v==="present").length} present`}
                    {Object.values(taken).filter(v=>v==="absent").length>0&&` · ${Object.values(taken).filter(v=>v==="absent").length} absent`}
                  </div>
                  <Btn sm v="lime" onClick={()=>{setAttClass(null);}}>Save & back</Btn>
                </div>
              </div>
            );
          })()}
        </div>
      )}

      {/* ── Delete confirmation modal ── */}
      {confirmDelete&&(
        <div style={{ position:"fixed", inset:0, zIndex:300,
          display:"flex", alignItems:"center", justifyContent:"center",
          background:"rgba(0,0,0,.35)", padding:"0 20px" }}>
          <div style={{ background:"#fff", borderRadius:16, padding:"28px 28px 24px",
            maxWidth:380, width:"100%", boxShadow:"0 16px 48px rgba(0,0,0,.18)",
            fontFamily:"'Plus Jakarta Sans',sans-serif" }}>
            <div style={{ width:44, height:44, borderRadius:12, background:RED_LT,
              display:"flex", alignItems:"center", justifyContent:"center", marginBottom:16 }}>
              <Trash2 size={20} color={RED} strokeWidth={1.4}/>
            </div>
            <div style={{ fontSize:16, fontWeight:500, color:N[900], marginBottom:6 }}>Delete this note?</div>
            <div style={{ fontSize:13, fontWeight:400, color:N[600], lineHeight:1.55, marginBottom:6 }}>
              This can't be undone.
            </div>
            <div style={{ background:N[50], border:`1px solid ${N[200]}`, borderRadius:8,
              padding:"10px 14px", fontSize:13, fontWeight:400, color:N[700],
              lineHeight:1.55, marginBottom:24, fontStyle:"italic" }}>
              "{confirmDelete.text.length>120?confirmDelete.text.slice(0,120)+"…":confirmDelete.text}"
            </div>
            <div style={{ display:"flex", gap:10 }}>
              <Btn full v="ghost" onClick={()=>setConfirmDelete(null)}>Cancel</Btn>
              <button onClick={()=>{delNote(confirmDelete.sid,confirmDelete.nid);setConfirmDelete(null);}}
                style={{ flex:1, padding:"9px 20px", borderRadius:8, border:"none",
                  background:RED, color:"#fff", fontWeight:500, fontSize:13.5,
                  cursor:"pointer", fontFamily:"'Plus Jakarta Sans',sans-serif" }}>
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </Shell>
  );
}

/* ═══════════════════════════════════════════
   ADMIN VIEW
═══════════════════════════════════════════ */
