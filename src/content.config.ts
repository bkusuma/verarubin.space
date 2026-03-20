import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const referenceSchema = z.object({
  label: z.string().default("Source"),
  url: z.string().url(),
  publisher: z.string().default(""),
  note: z.string().default(""),
  license: z.string().default(""),
});

const keyMetricSchema = z.object({
  label: z.string().default("Metric"),
  value: z.string().default(""),
  note: z.string().default(""),
});

const readingSchema = z.object({
  label: z.string().default("Reading"),
  radius_kpc: z.number().default(0),
  velocity_kms: z.number().default(0),
  note: z.string().default(""),
});

const biographyCollection = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/biography" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string().default(""),
      date: z.coerce.date(),
      order: z.number().default(100),
      summary: z.string().default(""),
      key_facts: z.array(z.string()).default([]),
      hero_image: image().optional(),
      hero_alt: z.string().default(""),
      hero_citation: z.string().default(""),
      hero_license: z.string().default(""),
      references: z.array(referenceSchema).default([]),
    }),
});

const dataLogsCollection = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/data_logs" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string().default(""),
      date: z.coerce.date(),
      order: z.number().default(100),
      galaxy_name: z.string().default(""),
      distance_ly: z.number().default(0),
      light_matter_ratio: z.number().default(10),
      instrument_used: z.string().default(""),
      summary: z.string().default(""),
      figure_image: image().optional(),
      figure_alt: z.string().default(""),
      figure_citation: z.string().default(""),
      figure_license: z.string().default(""),
      key_metrics: z.array(keyMetricSchema).default([]),
      spectrometer_readings: z.array(readingSchema).default([]),
      references: z.array(referenceSchema).default([]),
    }),
});

export const collections = {
  biography: biographyCollection,
  data_logs: dataLogsCollection,
};
