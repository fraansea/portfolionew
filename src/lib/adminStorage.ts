import type { ProjectDataInterface } from "./projectData";

const PROJECTS_STORAGE_KEY = "portfolio_admin_projects";
const HERO_CAROUSEL_STORAGE_KEY = "portfolio_hero_carousel_images";

export const getStoredProjects = (): ProjectDataInterface[] => {
  try {
    const stored = localStorage.getItem(PROJECTS_STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (e) {
    console.error("Failed to parse stored projects:", e);
  }
  return [];
};

export const saveProjects = (projects: ProjectDataInterface[]) => {
  localStorage.setItem(PROJECTS_STORAGE_KEY, JSON.stringify(projects));
};

/** Hero scrolling carousel images - each item is { src: string } */
export const getHeroCarouselImages = (): string[] => {
  try {
    const stored = localStorage.getItem(HERO_CAROUSEL_STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      return Array.isArray(parsed) ? parsed : [];
    }
  } catch (e) {
    console.error("Failed to parse hero carousel images:", e);
  }
  return [];
};

export const saveHeroCarouselImages = (images: string[]) => {
  localStorage.setItem(HERO_CAROUSEL_STORAGE_KEY, JSON.stringify(images));
};

export const generateId = (): string => {
  return `project_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
};

/**
 * Compress image to base64 with max width to reduce storage size
 */
export const compressImageToBase64 = (
  file: File,
  maxWidth = 1200
): Promise<string> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const reader = new FileReader();

    reader.onload = (e) => {
      img.src = e.target?.result as string;
    };

    img.onload = () => {
      const canvas = document.createElement("canvas");
      let { width, height } = img;

      if (width > maxWidth) {
        height = (height * maxWidth) / width;
        width = maxWidth;
      }

      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        reject(new Error("Could not get canvas context"));
        return;
      }
      ctx.drawImage(img, 0, 0, width, height);

      const base64 = canvas.toDataURL("image/jpeg", 0.8);
      resolve(base64);
    };

    img.onerror = () => reject(new Error("Failed to load image"));
    reader.readAsDataURL(file);
  });
};
