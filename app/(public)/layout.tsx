import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ParticleBackground from "@/components/animations/ParticleBackground";
import AdminShortcut from "@/components/layout/AdminShortcut";
import { Toaster } from "react-hot-toast";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <AdminShortcut />
      <ParticleBackground />
      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </div>
      <Toaster 
        position="top-right" 
        toastOptions={{
            style: {
                background: '#0d0d14',
                color: '#fff',
                border: '1px solid rgba(0,229,255,0.2)',
            },
            success: {
                iconTheme: {
                    primary: '#00e5ff',
                    secondary: '#000',
                },
            },
        }} 
      />
    </>
  );
}
