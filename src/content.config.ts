import { defineCollection, type SchemaContext } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { colorModes } from './types/section';

const blog = defineCollection({
  loader: glob({ 
    base: './src/content/blog', 
    pattern: '**/*.{md,mdx}' 
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      heroImage: z.optional(image()),
      tags: z.array(z.string()).optional(),
      author: z.string().optional(),
      featured: z.boolean().optional(),
    }),
});

const pages = defineCollection({
  loader: glob({
    base: './src/content/pages',
    pattern: '**/*.md',
  }),
  schema: ({ image }) => z.object({
    title: z.string().min(1),
    description: z.string().min(1).optional(),
    sections: z.array(z.discriminatedUnion('type', [
      z.object({
        type: z.literal('pageIntro'),
        props: z.object({
          eyebrow: z.string().min(1),
          headline: z.string().min(1),
          headlineEmphasis: z.string().optional(),
          subheadline: z.string().min(1),
          description: z.string().min(1),
          tagline: z.string().min(1),
          services: z.array(z.string().min(1)).min(1),
          linkText: z.string().min(1),
          href: z.string().min(1),
          id: z.string().optional(),
          colorMode: z.enum(colorModes).optional(),
        }).strict(),
      }).strict(),
      z.object({ type: z.literal('aboutHero'), props: z.object({}).strict().default({}) }).strict(),
      z.object({ type: z.literal('statsRibbon'), props: z.object({}).strict().default({}) }).strict(),
      z.object({ type: z.literal('philosophyHistory'), props: z.object({}).strict().default({}) }).strict(),
      z.object({ type: z.literal('team'), props: z.object({}).strict().default({}) }).strict(),
      z.object({
        type: z.literal('people'),
        props: z.object({
          colorMode: z.enum(colorModes).optional(),
          eyebrow: z.string().min(1),
          headline: z.string().min(1),
          id: z.string().optional(),
          subsections: z.array(z.object({
            name: z.string().min(1),
            email: z.string().email().optional(),
            role: z.string().min(1),
            biography: z.string().min(1),
            photos: z.array(z.object({
              src: image(),
              alt: z.string().min(1),
              objectPosition: z.enum(["top", "center", "bottom"]).optional(),
            }).strict()).min(1).max(2),
          }).strict()).min(1),
        }).strict(),
      }).strict(),
      z.object({
        type: z.literal('services'),
        props: z.object({
          colorMode: z.enum(colorModes).optional(),
          eyebrow: z.string().min(1),
          headline: z.string().min(1),
          id: z.string().optional(),
          subsections: z.array(z.object({
            headline: z.string().min(1),
            tagline: z.string().min(1),
            description: z.string().min(1),
            services: z.array(z.string().min(1)).min(1),
          }).strict()).min(1),
        }).strict(),
      }).strict(),
      z.object({
        type: z.literal('process'),
        props: z.object({
          colorMode: z.enum(colorModes).optional(),
          eyebrow: z.string().min(1),
          headline: z.string().min(1),
          id: z.string().optional(),
          subsections: z.array(z.object({
            number: z.string().min(1),
            headline: z.string().min(1),
            subheadline: z.string().min(1),
          }).strict()).min(1),
        }).strict(),
      }).strict(),
      z.object({
        type: z.literal('callout'),
        props: z.union([z.object({
          layout: z.literal('standard').optional(),
          colorMode: z.enum(colorModes).optional(),
          eyebrow: z.string().optional(),
          headline: z.string().min(1),
          subheadline: z.string().optional(),
          linkText: z.string().min(1),
          href: z.string().min(1),
          id: z.string().optional(),
        }).strict(), z.object({
          layout: z.literal('quotes'),
          colorMode: z.enum(colorModes).optional(),
          id: z.string().optional(),
          quotes: z.array(z.object({
            quote: z.string().min(1),
            name: z.string().min(1),
            role: z.string().min(1).optional(),
            organization: z.string().min(1).optional(),
          }).strict()).min(1),
        }).strict()]),
      }).strict(),
    ])),
  }),
});

const projectInfoText = z.object({
  eyebrow: z.string().optional(),
  headline: z.string().min(1),
  paragraphs: z.array(z.string().min(1)).min(1),
}).strict();

const detailPageSchema = ({ image }: SchemaContext) => z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    backLink: z.object({
      text: z.string().min(1),
      href: z.string().min(1),
      colorMode: z.enum(colorModes).optional(),
    }).strict().optional(),
    cta: z.object({
      headline: z.string().min(1),
      linkText: z.string().min(1),
      href: z.string().min(1),
      colorMode: z.enum(colorModes).optional(),
    }).strict().optional(),
    sections: z.array(z.discriminatedUnion('type', [
      z.object({
        type: z.literal('projectIntro'),
        props: z.object({
          headline: z.string().min(1),
          description: z.string().min(1),
          links: z.array(z.object({ text: z.string().min(1), href: z.string().min(1) })).optional(),
          id: z.string().optional(),
          colorMode: z.enum(colorModes).optional(),
        }).strict(),
      }).strict(),
      z.object({
        type: z.literal('projectHero'),
        props: z.object({
          eyebrow: z.string().min(1),
          headline: z.string().min(1),
          description: z.string().min(1),
          client: z.string().min(1),
          year: z.string().optional(),
          image: z.object({ src: image(), alt: z.string().min(1), caption: z.string().optional() }),
          id: z.string().optional(),
          colorMode: z.enum(colorModes).optional(),
        }).strict(),
      }).strict(),
      z.object({
        type: z.literal('projectStory'),
        props: z.object({
          layout: z.enum(['columns', 'stacked']).optional(),
          eyebrow: z.string().min(1),
          headline: z.string().min(1),
          subheadline: z.string().optional(),
          paragraphs: z.array(z.string().min(1)).optional(),
          subsections: z.array(z.object({
            headline: z.string().min(1).optional(),
            paragraphs: z.array(z.string().min(1)).optional(),
            image: z.object({ src: image(), alt: z.string().min(1), caption: z.string().optional() }).strict(),
          }).strict()).min(1),
          id: z.string().optional(),
          colorMode: z.enum(colorModes).optional(),
        }).strict(),
      }).strict(),
      z.object({
        type: z.literal('projectInfo'),
        props: z.object({
          id: z.string().optional(),
          colorMode: z.enum(colorModes).optional(),
          subsections: z.array(projectInfoText).min(1),
          feature: projectInfoText.extend({
            image: z.object({ src: image(), alt: z.string().min(1), caption: z.string().optional() }).strict(),
          }),
        }).strict(),
      }).strict(),
      z.object({
        type: z.literal('projectGallery'),
        props: z.object({
          id: z.string().optional(),
          colorMode: z.enum(colorModes).optional(),
          eyebrow: z.string().optional(),
          headline: z.string().min(1),
          images: z.array(z.object({
            src: image(),
            alt: z.string().min(1),
            caption: z.string().optional(),
          }).strict()).min(1),
        }).strict(),
      }).strict(),
      z.object({
        type: z.literal('video'),
        props: z.object({
          eyebrow: z.string().optional(),
          headline: z.string().min(1),
          embedUrl: z.string().url(),
          videoTitle: z.string().min(1).optional(),
          id: z.string().optional(),
          colorMode: z.enum(colorModes).optional(),
        }).strict(),
      }).strict(),
    ])),
  });

const projectPages = defineCollection({
  loader: glob({ base: './src/content/project-pages', pattern: '*.md' }),
  schema: detailPageSchema,
});

const servicePages = defineCollection({
  loader: glob({ base: './src/content/service-pages', pattern: '*.md' }),
  schema: detailPageSchema,
});

export const collections = { blog, pages, projectPages, servicePages };
