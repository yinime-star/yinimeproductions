import weightOfWaterImg from "@/assets/weight-of-water.jpg";
import rhythmsImg from "@/assets/rhythms-of-resilience.jpg";
import kenteImg from "@/assets/weaving-after-breakfast.webp";
import processionImg from "@/assets/procession.jpg";
import festivalAerialImg from "@/assets/festival-aerial.jpg";
import sheaHandsImg from "@/assets/shea-hands.jpg";
import grainPourImg from "@/assets/grain-pour.jpg";

export type Project = {
  slug: string;
  title: string;
  year: string;
  category: string;
  role: string;
  runtime?: string;
  director: string;
  location: string;
  cover: string;
  hero: string;
  synopsis: string;
  longSynopsis: string[];
  stills: string[];
  credits: { role: string; name: string }[];
  size?: "lg" | "md" | "sm";
};

export const projects: Project[] = [
  {
    slug: "rhythms-of-resilience",
    title: "Rhythms of Resilience",
    year: "2024",
    category: "Documentary",
    role: "Director · Producer",
    runtime: "62 min",
    director: "Yinime Productions",
    location: "Accra · Cape Coast, Ghana",
    cover: rhythmsImg,
    hero: rhythmsImg,
    synopsis:
      "A portrait of three Ghanaian artists who turn rhythm into a language of survival, memory, and joy.",
    longSynopsis: [
      "Across the markets of Accra and the fishing coasts of Cape Coast, Rhythms of Resilience follows three artists whose practice refuses to be quiet. A drummer, a seamstress, a poet — bound by the cadence of a country in motion.",
      "Filmed over eighteen months, the film moves between intimate portraiture and wide observational tableaux, listening for the music a culture makes when it carries itself forward.",
    ],
    stills: [
      "https://images.unsplash.com/photo-1504457047772-27faf1c00561?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1518709268805-4e9042af2176?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=1400&q=80",
    ],
    credits: [
      { role: "Director", name: "Yinime Productions" },
      { role: "Cinematography", name: "K. Mensah" },
      { role: "Editor", name: "A. Boateng" },
      { role: "Sound", name: "N. Owusu" },
      { role: "Original Score", name: "Kweku Sounds" },
    ],
    size: "lg",
  },
  {
    slug: "the-weight-of-water",
    title: "The Weight of Water",
    year: "2023",
    category: "Short Documentary",
    role: "Director",
    runtime: "18 min",
    director: "Yinime Productions",
    location: "Volta Region, Ghana",
    cover: weightOfWaterImg,
    hero: weightOfWaterImg,
    synopsis:
      "A meditative observation of women shaping daily life along Ghana's Volta River.",
    longSynopsis: [
      "A film about repetition, devotion, and the quiet labor that holds a community together.",
    ],
    stills: [
      "https://images.unsplash.com/photo-1547036967-23d11aacaee0?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1400&q=80",
    ],
    credits: [
      { role: "Director", name: "Yinime Productions" },
      { role: "Cinematography", name: "K. Mensah" },
    ],
    size: "md",
  },
  {
    slug: "weaving-after-breakfast",
    title: "Weaving, After Breakfast",
    year: "2023",
    category: "Cultural Series",
    role: "Creative Direction",
    runtime: "4 × 12 min",
    director: "Yinime Productions",
    location: "Kumasi, Ghana",
    cover: kenteImg,
    hero: kenteImg,
    synopsis:
      "A four-part series following the master weavers of Kumasi who work through the night.",
    longSynopsis: [
      "An intimate look at heritage craft, generational knowledge, and the slow, unbroken hours of making.",
    ],
    stills: [
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1485178575877-1a13bf489dfe?auto=format&fit=crop&w=1400&q=80",
    ],
    credits: [
      { role: "Creative Direction", name: "Yinime Productions" },
      { role: "Cinematography", name: "Y. Asante" },
    ],
    size: "md",
  },
  {
    slug: "the-chief-arrives",
    title: "The Chief Arrives",
    year: "2024",
    category: "Event Coverage",
    role: "Director · Producer",
    runtime: "8 min",
    director: "Yinime Productions",
    location: "Tamale, Ghana",
    cover: festivalAerialImg,
    hero: festivalAerialImg,
    synopsis:
      "An aerial portrait of a community gathering — thousands gathered under canopies, a town remembering itself.",
    longSynopsis: [
      "Filmed across a single afternoon in Tamale, the piece pairs sweeping drone tableaux with intimate portraiture on the ground — the procession, the elders, the colour and weight of arrival.",
    ],
    stills: [
      processionImg,
      festivalAerialImg,
    ],
    credits: [
      { role: "Director", name: "Yinime Productions" },
      { role: "Aerial", name: "Y. Asante" },
    ],
    size: "lg",
  },
  {
    slug: "the-shea-women",
    title: "The Shea Women",
    year: "2024",
    category: "Documentary",
    role: "Director",
    runtime: "22 min",
    director: "Yinime Productions",
    location: "Northern Region, Ghana",
    cover: sheaHandsImg,
    hero: sheaHandsImg,
    synopsis:
      "A quiet film about the women of the savannah whose hands carry shea from tree to bowl to market.",
    longSynopsis: [
      "From dawn harvests in the bush to the slow rhythm of parboiling and drying, the film follows a cooperative of women in northern Ghana whose work sustains a global trade — and a way of life that long predates it.",
    ],
    stills: [
      sheaHandsImg,
      grainPourImg,
    ],
    credits: [
      { role: "Director", name: "Yinime Productions" },
      { role: "Cinematography", name: "K. Mensah" },
    ],
    size: "md",
  },
];

export const getProject = (slug: string) =>
  projects.find((p) => p.slug === slug);

export const getNextProject = (slug: string) => {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
};
