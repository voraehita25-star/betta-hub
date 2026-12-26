import type { ReactNode } from "react";
import { BackToTop } from "@/components/back-to-top";

// Nested layout ครอบทุกหน้าใต้ /articles — ปุ่มกลับขึ้นบนสำหรับหน้ายาว
export default function ArticlesLayout({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <BackToTop />
    </>
  );
}
