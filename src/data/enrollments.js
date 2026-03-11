/* INIT_ENROLLMENTS — seed enrollments with realistic dates for the 48h rule demo.
   enrolledAt is ms timestamp. "Mar 3" entries are >48h ago → eligible for refund.
   A newly booked class would use Date.now() → within 48h → no refund. */
export const NOW_MS = new Date("2026-03-10T10:00:00").getTime();
export const OVER48 = NOW_MS - (72 * 3600 * 1000); /* 3 days ago — refund eligible */
export const UNDER48 = NOW_MS - (12 * 3600 * 1000); /* 12 hours ago — no refund */

export const INIT_ENROLLMENTS = [
  { studentId:1, classId:1, enrolledAt:OVER48  },
  { studentId:1, classId:2, enrolledAt:UNDER48 },
  { studentId:2, classId:1, enrolledAt:OVER48  },
  { studentId:3, classId:2, enrolledAt:OVER48  },
  { studentId:3, classId:5, enrolledAt:OVER48  },
  { studentId:4, classId:3, enrolledAt:OVER48  },
  { studentId:5, classId:5, enrolledAt:OVER48  },
];
