import { ACC, ACC_MID, AMB, N, RED } from "../constants/theme";
import { pct } from "./format";

export const sortC = list => [...list].sort((a, b) => pct(b.enrolled, b.capacity) - pct(a.enrolled, a.capacity));

export const stFor = c => {
  const p = pct(c.enrolled, c.capacity);
  if (p >= 80) return { label: `${c.enrolled}/${c.capacity} spots filled`, dot: RED, color: RED };
  if (p >= 40) return { label: `${c.enrolled}/${c.capacity} spots filled`, dot: AMB, color: AMB };
  if (p > 0) return { label: `${c.enrolled} enrolled`, dot: ACC_MID, color: ACC };
  return { label: "New class", dot: N[300], color: N[600] };
};
