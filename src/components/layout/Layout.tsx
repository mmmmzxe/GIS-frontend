import { ReactNode } from "react";
import { useLocation } from "wouter";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { ContactPopupProvider } from "./ContactPopup";
import PageTransition from "./PageTransition";
import RouteProgressBar from "./RouteProgressBar";

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const [location] = useLocation();
  const isHome = location === "/";

  return (
    <ContactPopupProvider>
      {/* Glowing route progress bar */}
      <RouteProgressBar />

      <div
        className="flex min-h-screen flex-col text-foreground selection:bg-primary/30"
        style={{ background: "var(--gis-bg)" }}
      >
        <Navbar />
        <main className={`flex-1 ${isHome ? "" : "pt-20"}`}>
          {/* Animated page transition wrapper */}
          <PageTransition>
            {children}
          </PageTransition>
        </main>
        <Footer />
      </div>
    </ContactPopupProvider>
  );
}
