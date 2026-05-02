import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useAdminSiteSummary } from "@/features/admin/api/useAdminSiteSummary";
import AdminOverviewTab from "@/features/admin/components/AdminOverviewTab";
import BrandingPanel from "@/features/branding/components/BrandingPanel";

export default function AdminDashboard({ onLogout }: { onLogout: () => void }) {
  const { data: summary, isLoading } = useAdminSiteSummary();
  const [activeTab, setActiveTab] = useState<"overview" | "branding">("overview");

  return (
    <div className="min-h-screen pt-20 pb-24" style={{ background: "var(--gis-bg)" }}>
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold mb-2">Admin Dashboard</h1>
            <p className="text-muted-foreground">Manage your website content and settings.</p>
          </div>
          <Button variant="outline" onClick={onLogout}>Logout</Button>
        </div>

        <div className="flex gap-1 mb-8 border-b border-[var(--gis-border)]">
          {[
            { id: "overview", label: "Overview" },
            { id: "branding", label: "Branding & Theme" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className="px-5 py-3 text-sm font-medium transition-colors relative"
              style={{
                color: activeTab === tab.id ? "var(--gis-gold)" : "var(--gis-text-muted)",
              }}
            >
              {tab.label}
              <span
                className="absolute bottom-0 left-0 right-0 h-0.5 transition-opacity duration-200"
                style={{
                  background: "var(--gis-gold)",
                  opacity: activeTab === tab.id ? 1 : 0,
                }}
              />
            </button>
          ))}
        </div>

        {activeTab === "overview" && <AdminOverviewTab summary={summary} isLoading={isLoading} />}
        {activeTab === "branding" && <BrandingPanel />}
      </div>
    </div>
  );
}