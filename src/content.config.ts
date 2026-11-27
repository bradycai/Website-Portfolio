import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// Case studies: one MDX file per project in src/content/projects.
const projects = defineCollection({
  loader: glob({ pattern: "**/*.mdx", base: "./src/content/projects" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      kind: z.string(),
      period: z.string(),
      year: z.string(),
      order: z.number(),
      stack: z.array(z.string()),
      award: z.string().optional(),
      // Three real numbers shown under the project, e.g. { value: "9", label: "risk rules" }.
      stats: z.array(z.object({ value: z.string(), label: z.string() })),
      // Optional sticky walkthrough on the case study page.
      story: z
        .array(z.object({ title: z.string(), body: z.string(), image: image(), alt: z.string() }))
        .optional(),
      links: z.object({
        code: z.string().optional(),
        live: z.string().optional(),
      }),
      // Either a screenshot or a named diagram component fills the cover frame.
      cover: image().optional(),
      coverAlt: z.string().optional(),
      diagram: z.enum(["trading"]).optional(),
      // Background color of the cover frame, picked to suit each project's own UI.
      tint: z.string(),
      // "one-page" fits the whole case study on one laptop screen (see OnePageCase.astro).
      // Named `format` because Astro reserves `layout` in MDX frontmatter for layout files.
      format: z.enum(["full", "one-page"]).default("full"),
      // Screenshots shown next to the cover in the one-page layout.
      gallery: z
        .array(
          z.object({
            image: image(),
            alt: z.string(),
            caption: z.string(),
            variant: z.enum(["wide", "phone"]).default("wide"),
          }),
        )
        .optional(),
    }),
});

export const collections = { projects };
