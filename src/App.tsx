import { Router as WouterRouter } from "wouter";
import AppRouter from "@/app/router/AppRouter";
import { AppProviders } from "@/app/providers/AppProviders";
import { Toaster } from "@/shared/components/ui/Toaster";
import Layout from "@/components/layout/Layout";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";

function AppContent() {
  useSmoothScroll();
  return (
    <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
      <Layout>
        <AppRouter />
      </Layout>
      <Toaster />
    </WouterRouter>
  );
}

function App() {
  return (
    <AppProviders>
      <AppContent />
    </AppProviders>
  );
}

export default App;
