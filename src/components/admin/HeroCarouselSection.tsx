import React, { useState, useRef } from "react";
import {
  getHeroCarouselImages,
  saveHeroCarouselImages,
  compressImageToBase64,
} from "@/lib/adminStorage";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Upload, X } from "lucide-react";
import { toast } from "sonner";

const DEFAULT_IMAGES = ["/one.png", "/two.png", "/three.png"];

export const HeroCarouselSection: React.FC = () => {
  const [images, setImages] = useState<string[]>(() => {
    const stored = getHeroCarouselImages();
    if (stored.length > 0) return stored;
    saveHeroCarouselImages(DEFAULT_IMAGES);
    return DEFAULT_IMAGES;
  });
  const [isAdding, setIsAdding] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const save = (newImages: string[]) => {
    setImages(newImages);
    saveHeroCarouselImages(newImages);
    window.dispatchEvent(new Event("hero-carousel-updated"));
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image file");
      return;
    }
    try {
      const base64 = await compressImageToBase64(file);
      save([...images, base64]);
      toast.success("Image added to carousel");
      setIsAdding(false);
    } catch {
      toast.error("Failed to upload image");
    }
    e.target.value = "";
  };

  const handleUrlAdd = (url: string) => {
    const trimmed = url.trim();
    if (trimmed && (trimmed.startsWith("http://") || trimmed.startsWith("https://") || trimmed.startsWith("/"))) {
      save([...images, trimmed]);
      toast.success("Image added to carousel");
      setIsAdding(false);
    }
  };

  const removeImage = (index: number) => {
    const updated = images.filter((_, i) => i !== index);
    save(updated);
    toast.success("Image removed");
  };

  const moveImage = (from: number, to: number) => {
    if (to < 0 || to >= images.length) return;
    const updated = [...images];
    const [removed] = updated.splice(from, 1);
    updated.splice(to, 0, removed);
    save(updated);
  };

  return (
    <Card className="mb-8">
      <CardHeader>
        <CardTitle>Hero Scrolling Carousel Images</CardTitle>
        <CardDescription>
          Add, reorder, or remove images shown in the horizontal scrolling section below your intro. Drag order: use ↑↓ buttons.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex flex-wrap gap-3">
          {images.map((src, i) => (
            <div
              key={i}
              className="group relative flex items-center gap-2 rounded-lg border bg-white p-2"
            >
              <div className="flex gap-1">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7"
                  onClick={() => moveImage(i, i - 1)}
                  disabled={i === 0}
                >
                  ↑
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7"
                  onClick={() => moveImage(i, i + 1)}
                  disabled={i === images.length - 1}
                >
                  ↓
                </Button>
              </div>
              <img
                src={src}
                alt={`Carousel ${i + 1}`}
                className="h-20 w-28 rounded object-cover"
              />
              <Button
                variant="ghost"
                size="icon"
                className="absolute -right-1 -top-1 h-6 w-6 rounded-full bg-red-100 text-red-600 hover:bg-red-200"
                onClick={() => removeImage(i)}
              >
                <X className="h-3 w-3" />
              </Button>
            </div>
          ))}
        </div>

        {isAdding ? (
          <div className="flex flex-wrap gap-3 rounded-lg border border-dashed p-4">
            <div className="space-y-2">
              <Label>Upload image</Label>
              <input
                ref={inputRef}
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="block text-sm"
              />
            </div>
            <div className="flex flex-1 flex-col gap-2">
              <Label>Or paste image URL</Label>
              <div className="flex gap-2">
                <Input
                  placeholder="https://... or /image.png"
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      handleUrlAdd((e.target as HTMLInputElement).value);
                      (e.target as HTMLInputElement).value = "";
                    }
                  }}
                />
                <Button
                  variant="outline"
                  onClick={(e) => {
                    const input = (e.target as HTMLElement).previousElementSibling as HTMLInputElement;
                    if (input?.value) {
                      handleUrlAdd(input.value);
                      input.value = "";
                    }
                  }}
                >
                  Add
                </Button>
              </div>
            </div>
            <Button variant="ghost" onClick={() => setIsAdding(false)}>
              Cancel
            </Button>
          </div>
        ) : (
          <Button variant="outline" onClick={() => setIsAdding(true)}>
            <Upload className="mr-2 h-4 w-4" />
            Add Image to Carousel
          </Button>
        )}
      </CardContent>
    </Card>
  );
};
