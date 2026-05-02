import { type ChangeEvent } from "react";
import { Palette, Upload, Sun, Moon, RefreshCw, Check, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useBrandingPanelController } from "@/features/branding/hooks/useBrandingPanelController";
import {
  type BrandingSettings,
} from "@/features/branding/model/branding";

export default function BrandingPanel() {
  const {
    form,
    setForm,
    isSaving,
    saveStatus,
    isExtracting,
    extractedPalette,
    logoPreview,
    logoUploadError,
    fileRef,
    handleSave,
    handleLogoUpload,
  } = useBrandingPanelController();

  const colorFields: { key: keyof BrandingSettings; label: string; desc: string }[] = [
    { key: "primaryColor", label: "Primary Color", desc: "Gold accent — buttons, links, highlights" },
    { key: "secondaryColor", label: "Secondary Color", desc: "Deep red — secondary accent" },
    { key: "accentColor", label: "Accent Color", desc: "Decorative accent" },
    { key: "backgroundLight", label: "Light Background", desc: "Used in light mode" },
    { key: "backgroundDark", label: "Dark Background", desc: "Used in dark mode" },
    { key: "textLight", label: "Light Text", desc: "Body text in light mode" },
    { key: "textDark", label: "Dark Text", desc: "Body text in dark mode" },
  ];

  const previewTheme = form.defaultTheme ?? "dark";

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-3">
        <Palette className="h-6 w-6" style={{ color: "var(--gis-gold)" }} />
        <div>
          <h2 className="text-xl font-bold">Branding & Theme Settings</h2>
          <p className="text-sm text-muted-foreground">Control the site's visual identity. Changes affect all visitors.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="space-y-6">
          <Card className="bg-card border-[var(--gis-border)]">
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Site Logo</CardTitle>
              <CardDescription>Upload a logo to use across the site</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <button
                type="button"
                className="relative w-full border-2 border-dashed rounded-lg p-6 flex flex-col items-center justify-center cursor-pointer hover:border-primary/50 transition-colors min-h-[140px]"
                style={{ borderColor: "var(--gis-border)" }}
                onClick={() => fileRef.current?.click()}
                aria-label="Upload site logo"
              >
                {logoPreview ? (
                  <img src={logoPreview} alt="Logo preview" className="max-h-20 max-w-full object-contain" />
                ) : (
                  <>
                    <Upload className="h-8 w-8 mb-2 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground text-center">Click to upload logo</p>
                    <p className="text-xs text-muted-foreground/60 mt-1">PNG, JPG, SVG up to 5MB</p>
                  </>
                )}
                {isExtracting ? (
                  <div className="absolute inset-0 bg-background/80 rounded-lg flex items-center justify-center">
                    <RefreshCw className="h-6 w-6 animate-spin" style={{ color: "var(--gis-gold)" }} />
                    <span className="ml-2 text-sm">Extracting colors…</span>
                  </div>
                ) : null}
              </button>
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(event: ChangeEvent<HTMLInputElement>) => {
                  const file = event.target.files?.[0];
                  if (file) {
                    void handleLogoUpload(file);
                  }
                }}
              />

              {logoUploadError ? <p className="text-xs text-destructive mt-1">{logoUploadError}</p> : null}

              <div className="space-y-1">
                <label htmlFor="branding-logo-url" className="text-xs text-muted-foreground font-medium">Logo URL (optional)</label>
                <Input
                  id="branding-logo-url"
                  value={form.logoUrl ?? ""}
                  onChange={(event) => setForm((previous) => ({ ...previous, logoUrl: event.target.value || null }))}
                  placeholder="https://example.com/logo.png"
                  className="bg-background text-sm"
                />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-[var(--gis-border)]">
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Active Theme</CardTitle>
              <CardDescription>Visitors see whichever mode you select</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { value: "dark" as const, label: "Dark Mode", icon: Moon },
                  { value: "light" as const, label: "Light Mode", icon: Sun },
                ].map(({ value, label, icon: Icon }) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setForm((previous) => ({ ...previous, defaultTheme: value }))}
                    className="flex flex-col items-center gap-2 p-4 rounded-lg border-2 transition-all"
                    style={{
                      borderColor: form.defaultTheme === value ? "var(--gis-gold)" : "var(--gis-border)",
                      background: form.defaultTheme === value ? "color-mix(in srgb, var(--gis-gold) 10%, transparent)" : "transparent",
                    }}
                  >
                    <Icon className="h-5 w-5" style={{ color: form.defaultTheme === value ? "var(--gis-gold)" : "var(--gis-text-muted)" }} />
                    <span className="text-sm font-medium" style={{ color: form.defaultTheme === value ? "var(--gis-gold)" : "var(--gis-text-muted)" }}>
                      {label}
                    </span>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-[var(--gis-border)]">
            <CardContent className="pt-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">Auto-Branding</p>
                  <p className="text-xs text-muted-foreground mt-0.5">Extract colors automatically from logo upload</p>
                </div>
                <button
                  type="button"
                  onClick={() => setForm((previous) => ({ ...previous, autoBranding: !previous.autoBranding }))}
                  className="relative h-6 w-11 rounded-full transition-colors duration-200"
                  style={{ background: form.autoBranding ? "var(--gis-gold)" : "var(--gis-border)" }}
                >
                  <span
                    className="absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-[var(--gis-surface)] shadow transition-transform duration-200"
                    style={{ transform: form.autoBranding ? "translateX(20px)" : "translateX(0)" }}
                  />
                </button>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <Card className="bg-card border-[var(--gis-border)]">
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Color Palette</CardTitle>
              <CardDescription>Customize each design token. Changes apply site-wide.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              {extractedPalette.length > 0 ? (
                <div className="space-y-2">
                  <p className="text-xs font-medium text-muted-foreground">Extracted from logo</p>
                  <div className="flex gap-2 flex-wrap">
                    {extractedPalette.map((color) => (
                      <button
                        key={color}
                        type="button"
                        onClick={() => setForm((previous) => ({ ...previous, primaryColor: color }))}
                        className="h-8 w-8 rounded-md border-2 border-[var(--gis-border)] hover:scale-110 transition-transform"
                        style={{ background: color }}
                        title={color}
                      />
                    ))}
                  </div>
                </div>
              ) : null}

              {colorFields.map(({ key, label, desc }) => (
                <div key={key} className="flex items-center gap-4">
                  <div className="relative flex-shrink-0">
                    <input
                      type="color"
                      value={(form[key] as string) ?? "#C8A000"}
                      onChange={(event) => setForm((previous) => ({ ...previous, [key]: event.target.value }))}
                      className="h-10 w-10 rounded-lg border cursor-pointer"
                      style={{ borderColor: "var(--gis-border)" }}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium">{label}</p>
                    <p className="text-xs text-muted-foreground">{desc}</p>
                  </div>
                  <Input
                    value={(form[key] as string) ?? ""}
                    onChange={(event) => setForm((previous) => ({ ...previous, [key]: event.target.value }))}
                    className="w-32 bg-background font-mono text-xs"
                    placeholder="#rrggbb"
                  />
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="bg-card border-[var(--gis-border)] overflow-hidden">
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Live Preview</CardTitle>
              <CardDescription>How key elements look with the current settings</CardDescription>
            </CardHeader>
            <CardContent>
              <div
                className="rounded-lg p-6 space-y-4"
                style={{
                  background: previewTheme === "dark" ? (form.backgroundDark ?? "var(--brand-bg-dark)") : (form.backgroundLight ?? "var(--brand-bg-light)"),
                  color: previewTheme === "dark" ? (form.textDark ?? "var(--brand-text-dark)") : (form.textLight ?? "var(--brand-text-light)"),
                }}
              >
                <div className="flex items-center justify-between px-4 py-3 rounded-md" style={{ background: previewTheme === "dark" ? "var(--preview-surface-dark)" : "var(--preview-surface-light)" }}>
                  <div className="text-sm font-bold tracking-wider" style={{ color: form.primaryColor ?? "var(--gis-gold)" }}>GIS</div>
                  <div className="flex items-center gap-3">
                    {["Home", "Services", "Projects"].map((item) => (
                      <span key={item} className="text-xs opacity-60">{item}</span>
                    ))}
                    <div className="px-3 py-1.5 rounded text-xs font-semibold" style={{ background: form.primaryColor ?? "var(--gis-gold)", color: "var(--preview-btn-text-light-bg)" }}>
                      Contact
                    </div>
                  </div>
                </div>

                <div className="py-2">
                  <p className="text-xs opacity-40 mb-1 tracking-widest uppercase font-bold">
                    <span className="inline-block w-4 h-px mr-2 align-middle" style={{ background: form.primaryColor ?? "var(--gis-gold)" }} />
                    GIS Global Integrated Systems
                  </p>
                  <h3 className="text-2xl font-black leading-tight">
                    Securing the <span style={{ color: form.primaryColor ?? "var(--gis-gold)" }}>Future</span> of Infrastructure.
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  <div className="px-4 py-2 text-xs font-bold rounded" style={{ background: form.primaryColor ?? "var(--gis-gold)", color: "var(--preview-btn-text-light-bg)" }}>
                    Primary Button
                  </div>
                  <div className="px-4 py-2 text-xs font-bold rounded border" style={{ borderColor: form.primaryColor ?? "var(--gis-gold)", color: form.primaryColor ?? "var(--gis-gold)" }}>
                    Outline Button
                  </div>
                  <div className="px-4 py-2 text-xs font-bold rounded" style={{ background: form.secondaryColor ?? "var(--brand-secondary)", color: "var(--preview-btn-text-dark-bg)" }}>
                    Secondary
                  </div>
                </div>

                <div className="p-4 rounded-md border" style={{ background: previewTheme === "dark" ? "var(--preview-surface-dark)" : "var(--preview-surface-light)", borderColor: previewTheme === "dark" ? "var(--preview-border-dark)" : "var(--preview-border-light)" }}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold">Sample Card</span>
                    <span className="text-xs" style={{ color: form.primaryColor ?? "var(--gis-gold)" }}>◆</span>
                  </div>
                  <p className="text-xs opacity-50">This is how content cards will appear with the selected colors and theme.</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <Button onClick={() => void handleSave()} disabled={isSaving} className="px-8" style={{ background: "var(--gis-gold)", color: "var(--brand-bg-dark)" }}>
          {isSaving ? (
            <>
              <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
              Saving…
            </>
          ) : (
            "Save Branding Settings"
          )}
        </Button>
        {saveStatus === "success" ? (
          <div className="flex items-center gap-2 text-sm text-[var(--gis-success)]">
            <Check className="h-4 w-4" />
            Settings saved and applied to all visitors
          </div>
        ) : null}
        {saveStatus === "error" ? (
          <div className="flex items-center gap-2 text-sm text-destructive">
            <AlertCircle className="h-4 w-4" />
            Failed to save settings
          </div>
        ) : null}
      </div>
    </div>
  );
}