export type Service = {
  title: string;
  group: "Production" | "Post-Production" | "Social Content";
  description: string;
};

export type Project = {
  title: string;
  category: string;
  industry: string;
  description: string;
};

export type Audience = {
  label: string;
};

export type ProcessStep = {
  title: string;
  description: string;
};

export type ProofItem = {
  title: string;
  description: string;
};

export type NavLink = {
  href: string;
  label: string;
};

export const navLinks: NavLink[] = [
  { href: "/work", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" }
];

export const services: Service[] = [
  {
    title: "Video Production",
    group: "Production",
    description:
      "Concept, filming, production, and delivery for brands, artists, events, products, and campaigns."
  },
  {
    title: "Video Post Production",
    group: "Post-Production",
    description:
      "Editing, color, subtitles, motion, VFX, and finishing for raw footage."
  },
  {
    title: "Audio Production",
    group: "Production",
    description:
      "Clean sound, voice enhancement, sound design, podcast editing, music integration, and mastering."
  },
  {
    title: "Photo Editing",
    group: "Post-Production",
    description:
      "Retouching, cleanup, color correction, background cleanup, and image enhancement."
  },
  {
    title: "Reels & Shorts Editing",
    group: "Social Content",
    description:
      "Short-form edits built for hooks, pace, retention, and platform fit."
  },
  {
    title: "Social Media Content Creation",
    group: "Social Content",
    description:
      "Platform-ready posts, reels, stories, ad creatives, campaign creatives, and content packages."
  },
  {
    title: "Motion Graphics",
    group: "Post-Production",
    description:
      "Logo animations, animated typography, lower thirds, transitions, explainer graphics, and social animations."
  },
  {
    title: "Thumbnail & Creative Design",
    group: "Social Content",
    description:
      "YouTube thumbnails, reel covers, campaign thumbnails, podcast covers, and promotional graphics."
  },
  {
    title: "Brand Content Production",
    group: "Social Content",
    description:
      "Monthly content packs, campaign assets, product visuals, promotional videos, brand reels, and multi-platform delivery."
  }
];

export const projects: Project[] = [
  {
    title: "Brand Campaign Edit",
    category: "Video Post Production",
    industry: "Brand Content",
    description:
      "A polished campaign edit prepared for social, ads, and web delivery."
  },
  {
    title: "Restaurant Reel Series",
    category: "Reels & Shorts Editing",
    industry: "Restaurant Content",
    description:
      "Short-form food edits with fast pacing, captions, music sync, and platform-ready formatting."
  },
  {
    title: "Creator Content Pack",
    category: "Social Media Content Creation",
    industry: "Creator Content",
    description:
      "A set of platform-ready edits and visuals for consistent creator publishing."
  },
  {
    title: "Product Photo Cleanup",
    category: "Photo Editing",
    industry: "Product Content",
    description:
      "Retouching, cleanup, and color refinement for a sharper product presentation."
  },
  {
    title: "Motion Identity Elements",
    category: "Motion Graphics",
    industry: "Brand Content",
    description:
      "Animated titles, transitions, and lower thirds for a more professional content system."
  },
  {
    title: "Thumbnail Design Set",
    category: "Thumbnail & Creative Design",
    industry: "YouTube / Campaign Creative",
    description:
      "High-contrast thumbnail concepts built for clarity, hierarchy, and discovery."
  }
];

export const audiences: Audience[] = [
  { label: "Businesses" },
  { label: "Creators & Influencers" },
  { label: "Restaurants & Cafes" },
  { label: "Real Estate Agencies" },
  { label: "Local Brands" },
  { label: "Marketing Agencies" }
];

export const processSteps: ProcessStep[] = [
  {
    title: "Brief",
    description:
      "Share the goal, format, audience, references, and assets for the project."
  },
  {
    title: "Direction",
    description:
      "Set the creative approach, pacing, visual mood, and delivery priorities."
  },
  {
    title: "Create / Edit",
    description:
      "Produce, edit, design, mix, refine, and prepare the content system."
  },
  {
    title: "Review",
    description:
      "Check the work together and tune details before the final export."
  },
  {
    title: "Deliver",
    description:
      "Package polished files for social, ads, web, campaigns, or launch use."
  }
];

export const proofItems: ProofItem[] = [
  {
    title: "Shoot",
    description: "Video production for brands, creators, and campaigns."
  },
  {
    title: "Edit",
    description: "Post-production, reels, color, audio, and retouching."
  },
  {
    title: "Deliver",
    description:
      "Platform-ready content for social, ads, and launch campaigns."
  }
];
