import { ACC_MID, AMB, N, RED } from "../../constants/theme";
import { pct } from "../../utils/format";

export const CapBar = ({ enrolled, capacity }) => {
  const p = pct(enrolled, capacity);
  const c = p >= 80 ? RED : p >= 40 ? AMB : ACC_MID;
  return (
    <div style={{ height: 2, background: N[200], borderRadius: 99, overflow: "hidden" }}>
      <div style={{ height: "100%", width: `${p}%`, background: c, borderRadius: 99, transition: "width .4s ease" }} />
    </div>
  );
};
