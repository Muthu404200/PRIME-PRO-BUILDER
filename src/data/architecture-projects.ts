export type ArchitectureCategory =
  | "All"
  | "Residential Architecture"
  | "Commercial Architecture"
  | "Building Elevation"
  | "Interior Design";

export interface ArchitectureSampleProject {
  id: string;
  label: string;
  category: Exclude<ArchitectureCategory, "All">;
  focus: string;
  summary: string;
  image: string;
  alt: string;
  aspect: "landscape" | "tall";
  isSample: true;
}

export const ARCHITECTURE_CATEGORIES: ArchitectureCategory[] = [
  "All",
  "Residential Architecture",
  "Commercial Architecture",
  "Building Elevation",
  "Interior Design",
];

// Centralized temporary sample design concepts — replace with verified project photography when ready
export const ARCHITECTURE_SAMPLE_PROJECTS: ArchitectureSampleProject[] = [
  {
    id: "sample-res-01",
    label: "Sample Concept 01",
    category: "Residential Architecture",
    focus: "Modern Indian Courtyard Residence",
    summary:
      "Contemporary two-story residential design concept combining cantilevered concrete slabs, warm timber soffits, and natural cross-ventilation.",
    image: "/images/arch-residential.jpg",
    alt: "Temporary sample contemporary residential villa with concrete framing, warm wood soffits, and courtyard glazing",
    aspect: "landscape",
    isSample: true,
  },
  {
    id: "sample-com-01",
    label: "Sample Concept 02",
    category: "Commercial Architecture",
    focus: "Contemporary Commercial Facade",
    summary:
      "Mid-rise commercial building concept featuring dark steel mullions, daylight curtain-wall glazing, and a grounded stone podium.",
    image: "/images/arch-commercial.jpg",
    alt: "Temporary sample modern mid-rise commercial building with glass curtain wall and stone podium",
    aspect: "tall",
    isSample: true,
  },
  {
    id: "sample-elev-01",
    label: "Sample Concept 03",
    category: "Building Elevation",
    focus: "3D Multi-Level Elevation Study",
    summary:
      "Mixed residential-commercial elevation concept balancing exposed steel framing, planted balcony terraces, and warm evening illumination.",
    image: "/images/hero-architecture.jpg",
    alt: "Temporary sample multi-story building elevation with structural steel columns, concrete slabs, and glass balconies",
    aspect: "landscape",
    isSample: true,
  },
  {
    id: "sample-int-01",
    label: "Sample Concept 04",
    category: "Interior Design",
    focus: "Double-Height Living & Spatial Volume",
    summary:
      "Open architectural interior study highlighting natural daylight, timber ceiling slats, clean structural columns, and balanced circulation.",
    image: "/images/arch-interior.jpg",
    alt: "Temporary sample contemporary double-height architectural interior with wood ceiling slats and structural concrete columns",
    aspect: "tall",
    isSample: true,
  },
  {
    id: "sample-res-02",
    label: "Sample Concept 05",
    category: "Residential Architecture",
    focus: "Custom 2D Planning & Verandah Flow",
    summary:
      "Tailored residential layout concept integrating shaded verandahs, daylight glazing, and practical multi-generational living zones.",
    image: "/images/hero-architecture.jpg",
    alt: "Temporary sample custom residential and mixed-use building exterior with warm architectural lighting",
    aspect: "landscape",
    isSample: true,
  },
  {
    id: "sample-elev-02",
    label: "Sample Concept 06",
    category: "Building Elevation",
    focus: "Urban Plot Elevation Proportion",
    summary:
      "Geometric street-facing facade rhythm crafted for contemporary urban plots, balancing natural light, privacy, and solar shading.",
    image: "/images/arch-commercial.jpg",
    alt: "Temporary sample contemporary street-facing architectural building elevation",
    aspect: "landscape",
    isSample: true,
  },
];
