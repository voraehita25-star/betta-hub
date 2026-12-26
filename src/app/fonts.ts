import { IBM_Plex_Sans_Thai, IBM_Plex_Sans_Thai_Looped } from "next/font/google";

// ฟอนต์ใช้ร่วมระหว่าง root layout และ global-error (global-error แทนที่ root layout ตอน error
// จึงต้อง re-apply ฟอนต์เอง) — ตั้งค่าที่นี่ที่เดียว เพื่อไม่ให้ weight/subset หลุดซิงก์กัน
// เนื้อความใช้แบบมีหัว เพราะหน้าบทความยาวและมีหัวอ่านง่ายกว่า ส่วนหัวข้อใช้แบบไม่มีหัวจากตระกูลเดียวกัน
export const bodyFont = IBM_Plex_Sans_Thai_Looped({
  subsets: ["latin", "thai"],
  weight: ["400", "600"],
  variable: "--font-body",
  display: "swap",
});

export const headingFont = IBM_Plex_Sans_Thai({
  subsets: ["latin", "thai"],
  weight: ["600", "700"],
  variable: "--font-title",
  display: "swap",
});
