import { useState } from "react";
import { CLASSES, STUDENTS, INIT_NOTES, INIT_CLASS_UPDATES, TX_INIT,
  NOW_MS, OVER48, UNDER48, DevToggle } from "./constants";
import { ParentView } from "./ParentView";
import { TeacherView } from "./TeacherView";
import { AdminView } from "./AdminView";

const INIT_ENROLLMENTS = [
  { studentId:1, classId:1, enrolledAt:OVER48  },
  { studentId:1, classId:2, enrolledAt:UNDER48 },
  { studentId:2, classId:1, enrolledAt:OVER48  },
  { studentId:3, classId:2, enrolledAt:OVER48  },
  { studentId:3, classId:5, enrolledAt:OVER48  },
  { studentId:4, classId:3, enrolledAt:OVER48  },
  { studentId:5, classId:5, enrolledAt:OVER48  },
];

export default function App() {
  const [role,setRole]     = useState("Parent");
  const [devOpen,setDevOpen] = useState(false);
  const [counts,setCounts] = useState(CLASSES.reduce((a,c)=>({...a,[c.id]:c.enrolled}),{}));
  const [notes,setNotes]   = useState(INIT_NOTES);
  const [balance,setBalance] = useState(47.50);
  const [txs,setTxs]       = useState(TX_INIT);
  const [enrollments,setEnrollments] = useState(INIT_ENROLLMENTS);

  const addTopUp  = amt=>{setBalance(b=>b+amt);setTxs(h=>[{id:Date.now(),date:"Mar 4",desc:"Wallet top-up",amount:amt,type:"credit"},...h]);};
  const bookClass = (id,cost)=>{
    const c=CLASSES.find(c=>c.id===id);
    setBalance(b=>b-cost);
    setTxs(h=>[{id:Date.now(),date:"Mar 4",desc:`${c.name} – Mar 4`,amount:cost,type:"debit"},...h]);
    setCounts(cc=>({...cc,[id]:cc[id]+1}));
    setEnrollments(e=>[...e,{studentId:STUDENTS[0].id,classId:id,enrolledAt:Date.now()}]);
  };

  /* cancelEnrollment — enforces 48h refund policy.
     >48h since enrollment → full semester credit back.
     ≤48h → no refund, enrollment removed, note added to tx history. */
  const cancelEnrollment = (studentId, classId) => {
    const enr = enrollments.find(e=>e.studentId===studentId&&e.classId===classId);
    const cls = CLASSES.find(c=>c.id===classId);
    const stu = STUDENTS.find(s=>s.id===studentId);
    const hoursElapsed = enr ? (Date.now()-enr.enrolledAt)/3600000 : 999;
    const eligible = hoursElapsed > 48;
    const sessLeft = (stu.weeksRemaining||cls.semesterWeeks) * cls.sessionsPerWeek;
    const refundAmt = cls.price * sessLeft;
    if(eligible) {
      setBalance(b=>b+refundAmt);
      setTxs(h=>[{id:Date.now(),date:"Mar 10",desc:`Refund – ${cls.name}`,amount:refundAmt,type:"credit"},...h]);
    } else {
      setTxs(h=>[{id:Date.now(),date:"Mar 10",desc:`Cancelled (no refund) – ${cls.name}`,amount:0,type:"cancel"},...h]);
    }
    setCounts(cc=>({...cc,[classId]:Math.max(0,(cc[classId]||1)-1)}));
    setEnrollments(e=>e.filter(e=>!(e.studentId===studentId&&e.classId===classId)));
    return { eligible, refundAmt };
  };

  const [classUpdates,setClassUpdates] = useState(INIT_CLASS_UPDATES);
  const addClassUpdate = (classId, teacher, text, photo=null) => {
    setClassUpdates(p=>({...p,[classId]:[{id:Date.now(),classId,teacher,text,photo,date:"Mar 4"},...(p[classId]||[])]}));
  };
  const pp = {notes,setNotes,classUpdates,addClassUpdate,balance,txs,addTopUp,bookClass,counts,enrollments,cancelEnrollment};

  return (
    <>
      {role==="Parent"  && <ParentView  {...pp}/>}
      {role==="Teacher" && <TeacherView {...pp}/>}
      {role==="Admin"   && <AdminView   counts={counts} notes={notes} classUpdates={classUpdates} addClassUpdate={addClassUpdate}/>}
      <DevToggle role={role} setRole={setRole} open={devOpen} setOpen={setDevOpen}/>
    </>
  );
}
