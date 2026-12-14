import type { Img } from "./types";

/** Photos from Pexels (free to use under the Pexels license). */
export const IMG = {
  congregation: { srcs: ["/images/jamaah/congregation.jpg"], caption: "صلاة الجماعة في المسجد", credit: "Abid Ali — Pexels", fallback: "🕌" },
  rows: { srcs: ["/images/jamaah/rows.jpg"], caption: "صفوف المصلين المستوية", credit: "Suryo Patriandito — Pexels", fallback: "🕌" },
  unity: { srcs: ["/images/jamaah/unity.jpg"], caption: "المسلمون يصلون جماعة", credit: "Ashik Abrar — Pexels", fallback: "🤝" },
  minarets: { srcs: ["/images/jamaah/minarets.jpg"], caption: "المسجد بيت الله", credit: "Astrel Fisher — Pexels", fallback: "🕌" },
  wudu: { srcs: ["/images/jamaah/wudu.jpg"], caption: "نتوضأ استعداداً للصلاة", credit: "Engin Akyurt — Pexels", fallback: "💧" },
  boy: { srcs: ["/images/jamaah/boy.jpg"], caption: "طفل في المسجد", credit: "Abdullah Ghatasheh — Pexels", fallback: "🧒" },
} satisfies Record<string, Img>;
