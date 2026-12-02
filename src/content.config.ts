import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const works = defineCollection({
  loader: glob({ base: "./src/content/works", pattern: "*.md" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      order: z.number().int().positive(),
      featured: z.boolean().default(false),
      detail: z.enum(["card-only", "project-detail"]).default("card-only"),
      category: z.enum(["Application", "Website"]),
      type: z.string(),
      status: z.string(),
      role: z.string(),
      roleItems: z.array(z.string().min(1)).min(1).optional(),
      developmentMethod: z.string().optional(),
      stack: z.array(z.string()).min(1),
      cover: image(),
      coverAlt: z.string().default(""),
      coverCaption: z.string().optional(),
      demo: z.url({ protocol: /^https?$/ }).optional(),
      github: z.url({ protocol: /^https?$/ }).optional(),
      website: z.url({ protocol: /^https?$/ }).optional(),
      plannedLinks: z.array(z.enum(["demo", "website", "github"])).default([]),
    }),
});

export const collections = { works };
