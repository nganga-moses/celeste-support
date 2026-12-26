/** Keep in step with src/data/models.ts on harmoniclabs.io. */
export type PlatformModel = {
  id: string;
  name: string;
  apiId: string;
  tier: string;
  release: string;
  summary: string;
  context: string;
  disk: string;
  memory: string;
  hardware: string;
  vision?: string;
};

export const MODELS: PlatformModel[] = [
  {
    id: "celeste-quartz",
    name: "Celeste Quartz",
    apiId: "celeste-quartz",
    tier: "Flagship default",
    release: "Coming January 2027",
    summary: "Everyday intelligence, coding, and deep research on any standard laptop.",
    context: "128K tokens (256K extended)",
    disk: "~2.8 GB",
    memory: "~4.5–5.5 GB",
    hardware: "16 GB+ laptops and desktops",
    vision: "Documents, charts, tables, and UI screenshots",
  },
  {
    id: "celeste-onyx",
    name: "Celeste Onyx",
    apiId: "celeste-onyx",
    tier: "Most capable",
    release: "Coming soon",
    summary: "Million-token codebase work, formal verification, and long-horizon agents on GPU workstations.",
    context: "1M tokens",
    disk: "~17 GB",
    memory: "24 GB+ recommended (16 GB with streaming)",
    hardware: "RTX 4090 / 5090 class GPUs or 32 GB+ unified memory workstations",
    vision: "High-resolution multi-page documents, schematics, and UI",
  },
  {
    id: "celeste-cobalt",
    name: "Celeste Cobalt",
    apiId: "celeste-cobalt",
    tier: "Pro laptops",
    release: "Coming soon",
    summary: "Fast multi-file engineering and dense document audits on 16–32 GB Pro laptops.",
    context: "1M tokens",
    disk: "~6.5 GB",
    memory: "~8–10 GB",
    hardware: "16–32 GB Pro laptops and mid-range RTX desktops",
    vision: "Native vision",
  },
  {
    id: "celeste-mica",
    name: "Celeste Mica",
    apiId: "celeste-mica",
    tier: "Fastest and lightest",
    release: "Coming soon",
    summary: "Sub-second responses in a 1 GB footprint, for 8 GB laptops and high-volume quick tasks.",
    context: "128K tokens",
    disk: "~1 GB",
    memory: "~1.8 GB",
    hardware: "8 GB+ laptops",
  },
];
