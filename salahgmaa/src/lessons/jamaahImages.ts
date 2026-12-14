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

/** The 4 photos of the textbook pages (ص ٧٨ – ٧٩).
 *  The teacher can replace each one from: لوحة المعلم ← 🖼️ صور الدرس من الكتاب
 *  (or put a file named book-1.jpg … book-4.jpg in public/images/jamaah/). */
export const BOOK = {
  b1: { ...IMG.congregation, slot: "book-1", srcs: ["/images/jamaah/book-1.jpg", ...IMG.congregation.srcs], caption: "مصلّون في المسجد" },
  b2: { ...IMG.boy, slot: "book-2", srcs: ["/images/jamaah/book-2.jpg", ...IMG.boy.srcs], caption: "أبٌ يصلّي مع أبنائه في المسجد" },
  b3: { ...IMG.minarets, slot: "book-3", srcs: ["/images/jamaah/book-3.jpg", ...IMG.minarets.srcs], caption: "المسجد" },
  b4: { ...IMG.rows, slot: "book-4", srcs: ["/images/jamaah/book-4.jpg", ...IMG.rows.srcs], caption: "صلاة الظهر في مُصلّى المدرسة" },
} satisfies Record<string, Img>;

export const BOOK_SLOTS: { slot: string; img: Img; where: string }[] = [
  { slot: "book-1", img: BOOK.b1, where: "ص ٧٨ (الصورة العليا) — المحطات ١ و٢ و١١" },
  { slot: "book-2", img: BOOK.b2, where: "ص ٧٨ (الصورة السفلى) — المحطات ٢ و٤" },
  { slot: "book-3", img: BOOK.b3, where: "ص ٧٩ (المسجد) — المحطتان ٥ و٦" },
  { slot: "book-4", img: BOOK.b4, where: "ص ٧٩ (مصلى المدرسة) — المحطتان ٧ و٨" },
];
