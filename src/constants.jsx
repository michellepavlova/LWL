import { AlertTriangle, ArrowDown, ArrowLeft, ArrowUp, Bell, BookOpen, Building, Calendar, Check, CheckCircle, ChevronRight, CreditCard, DollarSign, Edit3, FileText, Globe, History, Home, ImageOff, Inbox, Info, Lock, PlusCircle, Send, Settings, SlidersHorizontal, Smartphone, Trash2, Upload, User, Users, Wallet } from "lucide-react";
import {
  N,
  L,
  ACC,
  ACC_BG,
  ACC_BD,
  ACC_MID,
  RED,
  RED_LT,
  AMB,
  AMB_LT,
} from "./constants/theme";
import { fmt, pct } from "./utils/format";

export {
  N,
  L,
  ACC,
  ACC_BG,
  ACC_BD,
  ACC_MID,
  RED,
  RED_LT,
  AMB,
  AMB_LT,
  H1,
  H2,
  TOAST_S,
} from "./constants/theme";
export { fmt, pct } from "./utils/format";

/* ─────────────────────────────────────────────
   DATA
───────────────────────────────────────────── */
export { CLASSES } from "./data/classes";
export { STUDENTS } from "./data/students";
export { INIT_NOTES } from "./data/notes";
export { INIT_CLASS_UPDATES } from "./data/classUpdates";
export { TX_INIT } from "./data/transactions";
export { UPCOMING } from "./data/upcoming";
export { NOW_MS, OVER48, UNDER48, INIT_ENROLLMENTS } from "./data/enrollments";
export { Btn } from "./components/ui/Button";
export { Av } from "./components/ui/Avatar";
export { Lbl } from "./components/ui/Label";

export const sortC = list => [...list].sort((a,b)=>pct(b.enrolled,b.capacity)-pct(a.enrolled,a.capacity));
export const stFor = c => {
  const p = pct(c.enrolled, c.capacity);
  if (p>=80) return { label:`${c.enrolled}/${c.capacity} spots filled`, dot:RED,     color:RED     };
  if (p>=40) return { label:`${c.enrolled}/${c.capacity} spots filled`, dot:AMB,     color:AMB     };
  if (p>0)   return { label:`${c.enrolled} enrolled`,                   dot:ACC_MID, color:ACC     };
  return           { label:"New class",                                 dot:N[300],  color:N[600]  };
};

/* ─────────────────────────────────────────────
   ICONS — lucide-react
───────────────────────────────────────────── */
export const ICON_MAP = {
  wallet: Wallet, topup: PlusCircle, history: History, person: User,
  classes: Users, book: BookOpen, chevron: ChevronRight, back: ArrowLeft,
  check: CheckCircle, up: ArrowUp, down: ArrowDown, note: FileText,
  calendar: Calendar, lock: Lock, globe: Globe, compose: Edit3,
  home: Home, inbox: Inbox, settings: Settings,
};
export const Ico = ({ name, size=16, color=N[600] }) => {
  const C = ICON_MAP[name];
  if (!C) return null;
  return <C size={size} color={color} strokeWidth={1.5} style={{ display:"block", flexShrink:0 }}/>;
};

export const CapBar = ({ enrolled, capacity }) => {
  const p = pct(enrolled, capacity);
  const c = p>=80 ? RED : p>=40 ? AMB : ACC_MID;
  return (
    <div style={{ height:2, background:N[200], borderRadius:99, overflow:"hidden" }}>
      <div style={{ height:"100%", width:`${p}%`, background:c, borderRadius:99, transition:"width .4s ease" }}/>
    </div>
  );
};

export const Hr = () => <div style={{ height:1, background:N[50], margin:"12px 0" }}/>;

export const BackBtn = ({ onClick, label="Back" }) => (
  <button onClick={onClick} style={{ display:"inline-flex", alignItems:"center", gap:5,
    background:"none", border:"none", color:N[600], fontSize:12.5, fontWeight:400,
    cursor:"pointer", padding:"0 0 28px", fontFamily:"'Plus Jakarta Sans',sans-serif" }}>
    <Ico name="back" size={14} color={N[600]}/>
    {label}
  </button>
);

/* Date badge — pure Plus Jakarta Sans, no serif */
export const DateBadge = ({ dow, day }) => (
  <div style={{ width:42, textAlign:"center", flexShrink:0 }}>
    <div style={{ fontSize:10, fontWeight:400, color:N[600], textTransform:"uppercase", letterSpacing:"0.08em" }}>{dow}</div>
    <div style={{ fontSize:22, fontWeight:500, color:N[900], lineHeight:1.1, marginTop:1 }}>{day}</div>
  </div>
);

/* Action tile */
export const Tile = ({ iconName, label, sub, onClick, delay=0 }) => (
  <button className="tile" onClick={onClick}
    style={{ background:"#fff", border:`1px solid ${N[200]}`, borderRadius:12,
      padding:"20px 18px 18px", textAlign:"left", cursor:"pointer",
      fontFamily:"'Plus Jakarta Sans',sans-serif", display:"flex", flexDirection:"column", gap:18,
      animationDelay:`${delay}s` }}>
    <div style={{ color:N[600] }}><Ico name={iconName} size={18} color={N[600]}/></div>
    <div>
      <div style={{ fontSize:13.5, fontWeight:500, color:N[900], lineHeight:1.3 }}>{label}</div>
      {sub && <div style={{ fontSize:12, fontWeight:400, color:N[600], marginTop:3 }}>{sub}</div>}
    </div>
  </button>
);

export const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500&display=swap');
  * { box-sizing:border-box; margin:0; padding:0; }
  html, body { overflow-x: hidden; max-width: 100%; }
  body { font-family:'Plus Jakarta Sans',sans-serif; -webkit-font-smoothing:antialiased; background:${N[50]}; }

  @keyframes fi { from{opacity:0;transform:translateY(5px);} to{opacity:1;transform:translateY(0);} }
  .fi { animation:fi .2s ease both; }

  .tile { transition:box-shadow .13s, border-color .13s, transform .12s; }
  .tile:hover { box-shadow:0 3px 14px rgba(0,0,0,.07)!important; border-color:${N[300]}!important; transform:translateY(-1px); }

  .btnhov:hover { filter:brightness(.9); }
  .navhov:hover { background:${N[100]}!important; color:${N[900]}!important; }

  .rowbtn { transition:background .1s; }
  .rowbtn:hover { background:${N[50]}!important; }

  .pill { transition:background .1s, border-color .1s; }
  .pill:hover { background:${N[100]}!important; border-color:${N[300]}!important; }

  ::-webkit-scrollbar { width:4px; }
  ::-webkit-scrollbar-thumb { background:${N[200]}; border-radius:4px; }

  input:focus, textarea:focus {
    border-color:${ACC}!important;
    box-shadow:0 0 0 3px ${L[100]}!important;
    outline:none;
  }

  /* ── MOBILE ────────────────────────────── */
  .mobile-burger { display: none; }

  @media (max-width: 430px) {
    .desktop-nav    { display: none !important; }
    .desktop-avatar { display: none !important; }
    .mobile-burger  { display: flex !important; }
    .page-wrap  { padding: 20px 16px 60px !important; max-width: 100% !important; overflow-x: hidden !important; }
    .topbar-inner { padding: 0 16px !important; height: 50px !important; width: 100% !important; max-width: 100% !important; }
    .wordmark-gap { margin-right: 16px !important; }
    .nav-btn    { padding: 0 9px !important; font-size: 12px !important; gap: 3px !important; }
    .nav-btn svg { width: 13px !important; height: 13px !important; }
    .bal-label  { display: none !important; }

    .two-col    { display: block !important; }
    .two-col > * + * { margin-top: 24px; }
    .tile-grid  { grid-template-columns: 1fr 1fr !important; gap: 8px !important; }
    .class-grid { grid-template-columns: 1fr !important; }
    .wallet-grid{ display: block !important; }
    .wallet-grid > * + * { margin-top: 20px; }
    .profile-grid { display: block !important; }
    .profile-grid > * + * { margin-top: 24px; }
    .stat-grid  { grid-template-columns: 1fr 1fr !important; }

    .admin-table-row  { grid-template-columns: 1fr 80px 52px !important; }
    .admin-table-head { grid-template-columns: 1fr 80px 52px !important; }
    .col-schedule, .col-status { display: none !important; }

    .h1 { font-size: 22px !important; }
    .wallet-hero { padding: 20px !important; }
    .wallet-num  { font-size: 38px !important; }
    .monthly-card { flex-direction: column !important; gap: 10px !important; }

    .filter-row { flex-wrap: nowrap !important; overflow-x: auto !important; padding-bottom: 4px; -webkit-overflow-scrolling: touch; }
    .filter-row::-webkit-scrollbar { display: none; }
    .note-types { flex-direction: column !important; }
    .steps { gap: 6px !important; }
    .upcoming-row { padding: 12px 16px !important; gap: 12px !important; }
    .tx-row { padding: 12px 16px !important; }

    /* prevent any child from blowing out viewport */
    .page-wrap * { min-width: 0; }
    .page-wrap input, .page-wrap textarea { max-width: 100% !important; }

    /* wallet hero number smaller on narrow screens */
    .wallet-num { font-size: 34px !important; letter-spacing: -0.02em !important; }

    /* admin table: show only class name + cap bar */
    .admin-table-row  { grid-template-columns: 1fr 60px !important; }
    .admin-table-head { grid-template-columns: 1fr 60px !important; }
    .col-enrolled-btn { flex-direction: column !important; align-items: flex-start !important; }

    /* Teacher student list: full width tap targets */
    .rowbtn { min-height: 52px; }

    /* booking flow: full width buttons */
    .steps { font-size: 12px !important; }
  }
`;
