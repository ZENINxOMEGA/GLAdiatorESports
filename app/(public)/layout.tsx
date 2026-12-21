import { Toaster } from "react-hot-toast";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AdminShortcut from "@/components/layout/AdminShortcut";
import "./arena.css";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="arena">
      <AdminShortcut />
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Navbar />
      <main id="main">{children}</main>
      <Footer />
      <Toaster
        position="top-right"
        toastOptions={{ style: { background: "#181714", color: "#fff" } }}
      />
    </div>
  );
}
