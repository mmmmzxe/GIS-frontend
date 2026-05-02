import { Layers, Briefcase, Users, FileText, MessageSquare, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { AdminSiteSummary } from "@/features/admin/api/useAdminSiteSummary";

interface AdminOverviewTabProps {
  summary?: AdminSiteSummary;
  isLoading: boolean;
}

export default function AdminOverviewTab({ summary, isLoading }: AdminOverviewTabProps) {
  return (
    <>
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {Array.from({ length: 5 }, (_, index) => (
            <Card key={index} className="bg-card border-[var(--gis-border)]">
              <CardContent className="p-6 h-32" />
            </Card>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-12">
          <StatCard title="Services" value={summary?.totalServices ?? 0} icon={Layers} />
          <StatCard title="Projects" value={summary?.totalProjects ?? 0} icon={Briefcase} />
          <StatCard title="Clients" value={summary?.totalClients ?? 0} icon={Users} />
          <StatCard title="Blog Posts" value={summary?.totalBlogPosts ?? 0} icon={FileText} />
          <StatCard title="Unread Msgs" value={summary?.unreadMessages ?? 0} icon={MessageSquare} highlight={Boolean(summary?.unreadMessages)} />
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="bg-card border-[var(--gis-border)]">
          <CardHeader>
            <CardTitle>Content Management</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4">
            {["Services", "Projects", "Clients", "Blog Posts"].map((item) => (
              <div key={item} className="flex items-center justify-between p-4 rounded-lg bg-background border border-[var(--gis-border)]">
                <span className="font-medium">{item}</span>
                <Button variant="secondary" size="sm">Manage</Button>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="bg-card border-[var(--gis-border)]">
          <CardHeader>
            <CardTitle>Projects by Category</CardTitle>
          </CardHeader>
          <CardContent>
            {summary?.projectsByCategory.length ? (
              <div className="space-y-4">
                {summary.projectsByCategory.map((category) => (
                  <div key={category.category} className="flex items-center justify-between">
                    <span className="text-muted-foreground">{category.category}</span>
                    <span className="font-bold">{category.count}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground text-center py-8">No project data available.</p>
            )}
          </CardContent>
        </Card>
      </div>
    </>
  );
}

function StatCard({ title, value, icon: Icon, highlight = false }: { title: string; value: number; icon: LucideIcon; highlight?: boolean }) {
  return (
    <Card className={`bg-card border-[var(--gis-border)] ${highlight ? "border-primary border-opacity-50" : ""}`}>
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-medium text-muted-foreground">{title}</h3>
          <Icon className={`w-5 h-5 ${highlight ? "text-primary" : "text-muted-foreground"}`} />
        </div>
        <div className={`text-3xl font-bold ${highlight ? "text-primary" : ""}`}>{value}</div>
      </CardContent>
    </Card>
  );
}