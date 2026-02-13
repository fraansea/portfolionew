import React, { useState, useRef } from "react";
import type {
  ProjectDataInterface,
  ProjectOverviewSection,
  ProjectSectionImage,
} from "@/lib/projectData";
import {
  getStoredProjects,
  saveProjects,
  generateId,
  compressImageToBase64,
} from "@/lib/adminStorage";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { toast } from "sonner";
import { Upload, X, Plus, Trash2 } from "lucide-react";

interface ProjectFormProps {
  project?: ProjectDataInterface | null;
  onSuccess: () => void;
  onCancel: () => void;
}

const emptySection = (): ProjectOverviewSection => ({
  title: "New Section",
  description: "",
  images: [{ url: "", visible: true }],
});

const emptyProject: Omit<ProjectDataInterface, "id"> = {
  type: "website",
  title: "",
  live_link: "",
  description: "",
  titleImageUrl: "",
  sections: [emptySection()],
};

const ImageUploadField: React.FC<{
  label: string;
  image: ProjectSectionImage;
  onChange: (img: ProjectSectionImage) => void;
  onRemove?: () => void;
  showVisibility?: boolean;
  accept?: string;
}> = ({ label, image, onChange, onRemove, showVisibility = true, accept = "image/*" }) => {
  const { url: value, visible } = image;
  const inputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);

  const applyUrl = () => {
    const url = inputRef.current?.value?.trim();
    if (url && (url.startsWith("http://") || url.startsWith("https://"))) {
      onChange({ ...image, url });
    }
  };

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image file (JPG, PNG, WebP)");
      return;
    }
    setIsUploading(true);
    try {
      const base64 = await compressImageToBase64(file);
      onChange({ ...image, url: base64 });
      toast.success("Image uploaded");
    } catch (err) {
      toast.error("Failed to upload image");
    } finally {
      setIsUploading(false);
      e.target.value = "";
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <Label>{label}</Label>
        {showVisibility && (
          <div className="flex items-center gap-2">
            <span className="text-xs text-zinc-500">Show on site</span>
            <Switch
              checked={visible}
              onCheckedChange={(v) => onChange({ ...image, visible: v })}
            />
          </div>
        )}
      </div>
      <div className="flex gap-2">
        <div className="flex-1 rounded-lg border border-dashed border-zinc-300 p-4">
          {value ? (
            <div className="relative">
              <img
                src={value}
                alt="Preview"
                className={`h-24 w-full rounded object-cover ${visible ? "" : "opacity-40"}`}
              />
              <button
                type="button"
                onClick={() => onChange({ ...image, url: "" })}
                className="absolute right-2 top-2 rounded-full bg-black/60 p-1 text-white hover:bg-black/80"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <label className="flex cursor-pointer flex-col items-center gap-2 text-zinc-500">
              <input
                ref={inputRef}
                type="file"
                accept={accept}
                onChange={handleFile}
                className="hidden"
              />
              {isUploading ? (
                <span className="text-sm">Uploading...</span>
              ) : (
                <>
                  <Upload className="h-10 w-10" />
                  <span className="text-sm">Click to upload or paste URL below</span>
                </>
              )}
            </label>
          )}
        </div>
      </div>
      <div className="flex gap-2" key={value || "empty"}>
        <Input
          ref={inputRef}
          placeholder="Or paste image URL (https://...)"
          defaultValue={value.startsWith("http") ? value : ""}
          onBlur={applyUrl}
          onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), applyUrl())}
          className="flex-1"
        />
        <Button type="button" variant="outline" size="sm" onClick={applyUrl}>
          Use URL
        </Button>
      </div>
      {onRemove && (
        <Button type="button" variant="ghost" size="sm" className="text-red-600" onClick={onRemove}>
          Remove image
        </Button>
      )}
    </div>
  );
};

function ensureSections(p: ProjectDataInterface): ProjectDataInterface {
  if (p.sections && p.sections.length > 0) return p;
  const imgs: ProjectSectionImage[] = [];
  if (p.subImage1) imgs.push({ url: p.subImage1, visible: true });
  if (p.subImage2) imgs.push({ url: p.subImage2, visible: true });
  if (imgs.length === 0) imgs.push({ url: "", visible: true });
  return {
    ...p,
    sections: [
      {
        title: p.subTitle ?? "Solution",
        description: p.subDescription ?? "",
        images: imgs,
      },
    ],
  };
}

export const ProjectForm: React.FC<ProjectFormProps> = ({
  project,
  onSuccess,
  onCancel,
}) => {
  const [form, setForm] = useState<ProjectDataInterface>(() => {
    const base = project || { ...emptyProject, id: generateId() };
    return ensureSections(base);
  });

  const handleChange = (field: keyof ProjectDataInterface, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const addSection = () => {
    setForm((prev) => ({
      ...prev,
      sections: [...(prev.sections ?? []), emptySection()],
    }));
  };

  const removeSection = (index: number) => {
    setForm((prev) => ({
      ...prev,
      sections: prev.sections?.filter((_, i) => i !== index) ?? [],
    }));
  };

  const updateSection = (index: number, section: ProjectOverviewSection) => {
    setForm((prev) => {
      const next = [...(prev.sections ?? [])];
      next[index] = section;
      return { ...prev, sections: next };
    });
  };

  const addImageToSection = (sectionIndex: number) => {
    setForm((prev) => {
      const sections = [...(prev.sections ?? [])];
      sections[sectionIndex] = {
        ...sections[sectionIndex],
        images: [...sections[sectionIndex].images, { url: "", visible: true }],
      };
      return { ...prev, sections };
    });
  };

  const updateSectionImage = (
    sectionIndex: number,
    imageIndex: number,
    img: ProjectSectionImage
  ) => {
    setForm((prev) => {
      const sections = [...(prev.sections ?? [])];
      const imgs = [...sections[sectionIndex].images];
      imgs[imageIndex] = img;
      sections[sectionIndex] = { ...sections[sectionIndex], images: imgs };
      return { ...prev, sections };
    });
  };

  const removeSectionImage = (sectionIndex: number, imageIndex: number) => {
    setForm((prev) => {
      const sections = [...(prev.sections ?? [])];
      sections[sectionIndex] = {
        ...sections[sectionIndex],
        images: sections[sectionIndex].images.filter((_, i) => i !== imageIndex),
      };
      return { ...prev, sections };
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) {
      toast.error("Title is required");
      return;
    }
    const projects = getStoredProjects();
    const existingIndex = projects.findIndex((p) => p.id === form.id);
    const updated = [...projects];
    if (existingIndex >= 0) {
      updated[existingIndex] = form;
      toast.success("Project updated");
    } else {
      updated.push(form);
      toast.success("Project added");
    }
    saveProjects(updated);
    onSuccess();
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>{project ? "Edit Project" : "Add New Project"}</CardTitle>
          <CardDescription>
            Upload images or paste URLs. Images are compressed for storage.
          </CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="id">Project ID (URL slug)</Label>
              <Input
                id="id"
                value={form.id}
                onChange={(e) => handleChange("id", e.target.value.toLowerCase().replace(/\s+/g, "-"))}
                placeholder="studio-aoi"
                required
                disabled={!!project}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="type">Type</Label>
              <Input
                id="type"
                value={form.type}
                onChange={(e) => handleChange("type", e.target.value)}
                placeholder="website"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              value={form.title}
              onChange={(e) => handleChange("title", e.target.value)}
              placeholder="Studio Aoi"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="live_link">Live Website URL</Label>
            <Input
              id="live_link"
              type="url"
              value={form.live_link}
              onChange={(e) => handleChange("live_link", e.target.value)}
              placeholder="https://example.com"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description (Project Overview)</Label>
            <Textarea
              id="description"
              value={form.description}
              onChange={(e) => handleChange("description", e.target.value)}
              placeholder="Describe your project..."
              rows={4}
            />
          </div>

          <ImageUploadField
            label="Main/Title Image"
            image={{ url: form.titleImageUrl, visible: true }}
            onChange={(img) => handleChange("titleImageUrl", img.url)}
            showVisibility={false}
          />

          <div className="space-y-6 border-t pt-6">
            <div className="flex items-center justify-between">
              <h4 className="font-medium">Overview Sections</h4>
              <Button type="button" variant="outline" size="sm" onClick={addSection}>
                <Plus className="mr-2 h-4 w-4" />
                Add New Section
              </Button>
            </div>
            {(form.sections ?? []).map((section, sectionIndex) => (
              <div
                key={sectionIndex}
                className="rounded-lg border border-zinc-200 bg-zinc-50/50 p-4"
              >
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-sm font-medium">
                    Section {sectionIndex + 1}
                  </span>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="text-red-600"
                    onClick={() => removeSection(sectionIndex)}
                  >
                    <Trash2 className="mr-1 h-4 w-4" />
                    Remove section
                  </Button>
                </div>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>Section Title</Label>
                    <Input
                      value={section.title}
                      onChange={(e) =>
                        updateSection(sectionIndex, {
                          ...section,
                          title: e.target.value,
                        })
                      }
                      placeholder="Solution / User Flow / etc."
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Section Description</Label>
                    <Textarea
                      value={section.description}
                      onChange={(e) =>
                        updateSection(sectionIndex, {
                          ...section,
                          description: e.target.value,
                        })
                      }
                      placeholder="Project details..."
                      rows={3}
                    />
                  </div>
                  {section.images.map((img, imgIndex) => (
                    <ImageUploadField
                      key={imgIndex}
                      label={`Image ${imgIndex + 1}`}
                      image={img}
                      onChange={(newImg) =>
                        updateSectionImage(sectionIndex, imgIndex, newImg)
                      }
                      onRemove={
                        section.images.length > 1
                          ? () => removeSectionImage(sectionIndex, imgIndex)
                          : undefined
                      }
                    />
                  ))}
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => addImageToSection(sectionIndex)}
                  >
                    <Plus className="mr-2 h-4 w-4" />
                    Add Image
                  </Button>
                </div>
              </div>
            ))}
          </div>

          <div className="flex gap-2">
            <Button type="submit">Save Project</Button>
            <Button type="button" variant="outline" onClick={onCancel}>
              Cancel
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};
