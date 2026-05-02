import { useEffect, useRef, useState } from "react";
import { getApiBase } from "@/lib/api-base";
import { requestUploadUrl } from "@/lib/admin-client";
import {
  useBrandingColorExtraction,
  useBrandingUpdate,
} from "@/features/branding/api/useBrandingSettings";
import { useTheme } from "@/features/branding/providers/ThemeProvider";
import {
  getBrandingFormState,
  type BrandingSettings,
} from "@/features/branding/model/branding";

const MAX_LOGO_SIZE_BYTES = 5 * 1024 * 1024;

export function useBrandingPanelController() {
  const { branding, refetch } = useTheme();
  const updateBrandingMutation = useBrandingUpdate();
  const extractBrandingMutation = useBrandingColorExtraction();
  const [form, setForm] = useState<Partial<BrandingSettings>>(() => getBrandingFormState(branding));
  const [isSaving, setIsSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState<"idle" | "success" | "error">("idle");
  const [isExtracting, setIsExtracting] = useState(false);
  const [extractedPalette, setExtractedPalette] = useState<string[]>([]);
  const [logoPreview, setLogoPreview] = useState<string | null>(null);
  const [logoUploadError, setLogoUploadError] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    return () => {
      if (logoPreview?.startsWith("blob:")) {
        URL.revokeObjectURL(logoPreview);
      }
    };
  }, [logoPreview]);

  useEffect(() => {
    if (branding.logoUrl) {
      setLogoPreview((currentPreview) => currentPreview ?? branding.logoUrl);
    }
  }, [branding.logoUrl]);

  useEffect(() => {
    setForm((currentForm) => {
      if (Object.keys(currentForm).length > 0) {
        return currentForm;
      }

      return getBrandingFormState(branding);
    });
  }, [branding]);

  const handleSave = async () => {
    setIsSaving(true);
    setSaveStatus("idle");
    try {
      await updateBrandingMutation.mutateAsync({ data: form });
      setSaveStatus("success");
      refetch();
      setTimeout(() => setSaveStatus("idle"), 3000);
    } catch {
      setSaveStatus("error");
    } finally {
      setIsSaving(false);
    }
  };

  const applyExtractedPalette = async (file: File) => {
    if (!form.autoBranding) {
      return;
    }

    setIsExtracting(true);
    try {
      const colors = await extractBrandingMutation.mutateAsync({ data: { logo: file } });
      setExtractedPalette(colors.palette ?? []);
      setForm((previous) => ({
        ...previous,
        primaryColor: colors.primaryColor,
        secondaryColor: colors.secondaryColor,
        accentColor: colors.accentColor,
        backgroundLight: colors.backgroundLight,
        backgroundDark: colors.backgroundDark,
      }));
    } catch {
      setLogoUploadError("Color extraction failed — colors were not updated. You can adjust them manually.");
    } finally {
      setIsExtracting(false);
    }
  };

  const handleLogoUpload = async (file: File) => {
    if (!file.type.startsWith("image/")) {
      setLogoUploadError("Please upload a valid image file.");
      return;
    }

    if (file.size > MAX_LOGO_SIZE_BYTES) {
      setLogoUploadError("Logo must be 5MB or smaller.");
      return;
    }

    const preview = URL.createObjectURL(file);
    if (logoPreview?.startsWith("blob:")) {
      URL.revokeObjectURL(logoPreview);
    }
    setLogoPreview(preview);
    setLogoUploadError(null);

    const base = getApiBase();

    try {
      const { uploadURL, objectPath } = await requestUploadUrl({
        name: file.name,
        size: file.size,
        contentType: file.type,
      });
      const uploadResponse = await fetch(uploadURL, {
        method: "PUT",
        headers: { "Content-Type": file.type },
        body: file,
      });

      if (!uploadResponse.ok) {
        setLogoUploadError("Upload to storage failed. Please try again.");
        return;
      }

      const relativePath = `${base}/api/storage${objectPath}`;
      const storedLogoUrl = new URL(relativePath, window.location.origin).toString();
      setForm((previous) => ({ ...previous, logoUrl: storedLogoUrl }));
    } catch {
      setLogoUploadError("Network error during upload. Please check your connection.");
      return;
    }

    await applyExtractedPalette(file);
  };

  return {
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
  };
}