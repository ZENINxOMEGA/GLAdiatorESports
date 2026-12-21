"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

export default function AdminShortcut() {
  const router = useRouter();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Do not trigger if the user is typing in an input or textarea
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }

      // Uncommon shortcut: Ctrl + Alt + Shift + A
      if (e.ctrlKey && e.altKey && e.shiftKey && e.key.toLowerCase() === "a") {
        e.preventDefault();
        toast("Opening admin login", {
          style: {
            background: "rgba(5, 5, 7, 0.95)",
            color: "#ff775d",
            border: "1px solid rgba(255,119,93, 0.4)",
            backdropFilter: "blur(10px)",
          },
        });
        sessionStorage.setItem("admin_unlocked", "true");
        router.push("/login");
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [router]);

  return null;
}
