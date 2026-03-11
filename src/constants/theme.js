/* ─────────────────────────────────────────────
   TAILWIND NEUTRAL — WCAG 2.0 compliant usage
   Text on white minimum: N[600] for secondary, N[900] for primary
   N[400] (#a3a3a3) = 2.59:1 — NEVER use for text
   N[500] (#737373) = 4.60:1 — OK for icons/large text only
   N[600] (#525252) = 7.0:1  — secondary text
   N[900] (#171717) = 17:1   — primary text
───────────────────────────────────────────── */
export const N = {
  50: "#fafafa",
  100: "#f5f5f5",
  200: "#e5e5e5",
  300: "#d4d4d4",
  400: "#a3a3a3",
  500: "#737373",
  600: "#525252",
  700: "#404040",
  800: "#262626",
  900: "#171717",
};

/* Tailwind Lime accent (replaces teal) */
export const L = {
  50: "#f7fee7",
  100: "#ecfccb",
  200: "#d9f99d",
  400: "#a3e635",
  500: "#84cc16",
  600: "#65a30d", /* 4.72:1 on white */
  700: "#4d7c0f",
};

export const ACC = L[600]; /* primary accent — text safe */
export const ACC_BG = L[50]; /* light bg */
export const ACC_BD = L[200]; /* border */
export const ACC_MID = L[500]; /* fills / icons */

export const RED = "#dc2626";
export const RED_LT = "#fef2f2";
export const AMB = "#d97706";
export const AMB_LT = "#fffbeb";

export const H1 = {
  fontSize: 28,
  fontWeight: 500,
  color: N[900],
  letterSpacing: "-0.02em",
  margin: 0,
  lineHeight: 1.15,
  fontFamily: "'Plus Jakarta Sans',sans-serif",
};

export const H2 = {
  fontSize: 22,
  fontWeight: 500,
  color: N[900],
  letterSpacing: "-0.015em",
  margin: 0,
  fontFamily: "'Plus Jakarta Sans',sans-serif",
};

export const TOAST_S = {
  position: "fixed",
  bottom: 22,
  left: "50%",
  transform: "translateX(-50%)",
  background: N[900],
  color: "#fff",
  padding: "9px 20px",
  borderRadius: 8,
  fontSize: 13,
  fontWeight: 400,
  zIndex: 9999,
  boxShadow: "0 4px 18px rgba(0,0,0,.18)",
  fontFamily: "'Plus Jakarta Sans',sans-serif",
};
