// schemas/teamMember.ts
import { defineType, defineField } from 'sanity';

export const teamMember = defineType({
  name: 'teamMember',
  title: 'Team Member',
  type: 'document',
  groups: [
    { name: 'content', title: 'Content' },
    { name: 'seo', title: 'SEO & Metadata' },
    { name: 'credentials', title: 'Credentials' },
  ],
  fields: [
    // === BASIC INFO ===
    defineField({
      name: 'name',
      title: 'Full Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
      group: 'content',
    }),
    defineField({
      name: 'slug',
      title: 'Slug (URL)',
      type: 'slug',
      options: { source: 'name' },
      validation: (Rule) => Rule.required(),
      group: 'content',
    }),
    defineField({
      name: 'position',
      title: 'Position',
      type: 'string',
      validation: (Rule) => Rule.required(),
      group: 'content',
    }),
    defineField({
      name: 'photo',
      title: 'Professional Photo',
      type: 'image',
      options: { hotspot: true },
      fields: [
        { name: 'alt', title: 'Alt Text', type: 'string' },
      ],
      validation: (Rule) => Rule.required(),
      group: 'content',
    }),

    // === HERO & STORY ===
    defineField({
      name: 'heroStatement',
      title: 'Hero Statement (1 Sentence)',
      type: 'string',
      description: 'e.g., "I help families protect their legacy through strategic estate planning."',
      validation: (Rule) => Rule.required().max(120),
      group: 'content',
    }),
    defineField({
      name: 'personalStory',
      title: 'Personal Story',
      type: 'text',
      rows: 4,
      description: '3-5 sentences. Why you chose law, your mission.',
      validation: (Rule) => Rule.required().min(100).max(400),
      group: 'content',
    }),

    // === PRACTICE AREAS ===
    defineField({
      name: 'practiceAreas',
      title: 'Practice Areas with Results',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'area', title: 'Area', type: 'string', validation: (Rule) => Rule.required() },
            { name: 'result', title: 'Result (e.g., $5M recovered)', type: 'string' },
          ],
          preview: {
            select: { title: 'area', subtitle: 'result' },
            prepare({ title, subtitle }: any) {
              return { title, subtitle: subtitle ? `— ${subtitle}` : '' };
            },
          },
        },
      ],
      validation: (Rule) => Rule.min(3).max(6),
      group: 'content',
    }),

    // === NOTABLE ACHIEVEMENTS ===
    defineField({
      name: 'achievements',
      title: 'Notable Achievements',
      type: 'array',
      of: [{ type: 'string' }],
      validation: (Rule) => Rule.min(2).max(5),
      group: 'content',
    }),

    // === CLIENT RESULTS (ANONYMIZED) ===
    defineField({
      name: 'clientResults',
      title: 'Client Results (Anonymized)',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'title', title: 'Case Title', type: 'string' },
            { name: 'outcome', title: 'Outcome', type: 'string' },
          ],
        },
      ],
      validation: (Rule) => Rule.min(1).max(3),
      group: 'content',
    }),

    // === TESTIMONIALS ===
    defineField({
      name: 'testimonials',
      title: 'Client Testimonials',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'quote', title: 'Quote', type: 'text', rows: 3 },
            { name: 'author', title: 'Client Name', type: 'string' },
            { name: 'role', title: 'Client Role', type: 'string' },
          ],
        },
      ],
      validation: (Rule) => Rule.min(1).max(3),
      group: 'content',
    }),

    // === EDUCATION & BAR ===
    defineField({
      name: 'education',
      title: 'Education',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'degree', title: 'Degree', type: 'string' },
            { name: 'institution', title: 'Institution', type: 'string' },
            { name: 'year', title: 'Year', type: 'string' },
          ],
        },
      ],
      validation: (Rule) => Rule.min(1),
      group: 'credentials',
    }),
    defineField({
      name: 'barAdmissions',
      title: 'Bar Admissions',
      type: 'array',
      of: [{ type: 'string' }],
      group: 'credentials',
    }),

    // === PUBLICATIONS & SPEAKING ===
    defineField({
      name: 'publications',
      title: 'Publications & Speaking',
      type: 'array',
      of: [{ type: 'string' }],
      group: 'credentials',
    }),

    // === COMMUNITY ===
    defineField({
      name: 'community',
      title: 'Community Involvement',
      type: 'array',
      of: [{ type: 'string' }],
      group: 'credentials',
    }),

    // === SEO ===
    defineField({
      name: 'seoTitle',
      title: 'SEO Title',
      type: 'string',
      description: 'e.g., "John Doe | Family Law Attorney in Addis Ababa"',
      validation: (Rule) => Rule.max(70),
      group: 'seo',
    }),
    defineField({
      name: 'seoDescription',
      title: 'SEO Description',
      type: 'text',
      rows: 3,
      validation: (Rule) => Rule.max(160),
      group: 'seo',
    }),
  ],

  preview: {
    select: {
      title: 'name',
      subtitle: 'position',
      media: 'photo',
    },
  },
});