import { lazy, Suspense } from "react";
import { Route, Switch, useLocation } from "wouter";
import { AppRouteErrorBoundary } from "@/app/router/AppRouteErrorBoundary";
import RouteFallback from "@/app/router/RouteFallback";
import NotFoundPage from "@/app/router/NotFoundPage";
import HomePage from "@/features/home/pages/HomePage";

const AboutPage = lazy(() => import("@/features/about/pages/AboutPage"));
const ServicesPage = lazy(() => import("@/features/services/pages/ServicesPage"));
const ServiceDetailPage = lazy(() => import("@/features/services/pages/ServiceDetailPage"));
const ProjectsPage = lazy(() => import("@/features/projects/pages/ProjectsPage"));
const ProjectDetailPage = lazy(() => import("@/features/projects/pages/ProjectDetailPage"));
const ClientsPage = lazy(() => import("@/features/clients/pages/ClientsPage"));
const BlogPage = lazy(() => import("@/features/blog/pages/BlogPage"));
const BlogDetailPage = lazy(() => import("@/features/blog/pages/BlogDetailPage"));
const ContactPage = lazy(() => import("@/features/contact/pages/ContactPage"));
const AdminPage = lazy(() => import("@/features/admin/pages/AdminPage"));

export default function AppRouter() {
  const [location] = useLocation();

  return (
    <AppRouteErrorBoundary resetKey={location}>
      <Suspense fallback={<RouteFallback />}>
        <Switch>
          <Route path="/" component={HomePage} />
          <Route path="/about" component={AboutPage} />
          <Route path="/services" component={ServicesPage} />
          <Route path="/services/:id" component={ServiceDetailPage} />
          <Route path="/projects" component={ProjectsPage} />
          <Route path="/projects/:id" component={ProjectDetailPage} />
          <Route path="/clients" component={ClientsPage} />
          <Route path="/blog" component={BlogPage} />
          <Route path="/blog/:id" component={BlogDetailPage} />
          <Route path="/contact" component={ContactPage} />
          <Route path="/admin" component={AdminPage} />
          <Route component={NotFoundPage} />
        </Switch>
      </Suspense>
    </AppRouteErrorBoundary>
  );
}