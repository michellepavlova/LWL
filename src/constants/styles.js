import { ACC, L, N } from "./theme";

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
