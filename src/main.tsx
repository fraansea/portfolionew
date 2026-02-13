import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { seedProjectsIfEmpty } from "@/lib/projectData";
import { getHeroCarouselImages, saveHeroCarouselImages } from "@/lib/adminStorage";

seedProjectsIfEmpty();

// Seed hero carousel images if empty
if (getHeroCarouselImages().length === 0) {
  saveHeroCarouselImages(["/one.png", "/two.png", "/three.png"]);
}

createRoot(document.getElementById("root")!).render(<App />);
