// schemas/legalResource.ts
import { defineType, defineField } from 'sanity';
import { DocumentTextIcon } from '@sanity/icons';

export const legalResource = defineType({
  name: 'legalResource',
  title: 'Legal Resource',
  type: 'document',
  icon: DocumentTextIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'title' },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 3,
      validation: (Rule) => Rule.required().max(300),
    }),
    defineField({
      name: 'resourceType',
      title: 'Resource type',
      type: 'string',
      options: {
        layout: 'radio',
        list: [
          { title: 'Guide', value: 'guide' },
          { title: 'Template', value: 'template' },
          { title: 'Checklist', value: 'checklist' },
          { title: 'Client alert', value: 'client-alert' },
          { title: 'Form', value: 'form' },
        ],
      },
      initialValue: 'guide',
    }),
    defineField({
      name: 'overview',
      title: 'Overview',
      type: 'blockContent',
      description:
        'Shown on the resource page. Leave it empty and the page falls back to the description and the PDF.',
    }),
    defineField({
      name: 'keyTakeaways',
      title: 'Key takeaways',
      type: 'array',
      description: 'Up to five short points, shown on the resource page.',
      of: [{ type: 'string' }],
      validation: (Rule) => Rule.max(5),
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          { title: 'Civil Law', value: 'civil' },
          { title: 'Business Law', value: 'business' },
          { title: 'Family Law', value: 'family' },
          { title: 'Criminal Law', value: 'criminal' },
          { title: 'Investment Law', value: 'investment' },
        ],
      },
    }),
    defineField({
      name: 'pdf',
      title: 'PDF File',
      type: 'file',
      options: { accept: '.pdf' },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'pages',
      title: 'Page count',
      type: 'number',
      validation: (Rule) => Rule.integer().positive(),
    }),
    defineField({
      name: 'language',
      title: 'Language',
      type: 'string',
      options: { list: ['English', 'Amharic', 'Bilingual'] },
    }),
    defineField({
      name: 'version',
      title: 'Version',
      type: 'string',
      description: 'For example "2024 edition".',
    }),
    defineField({
      name: 'thumbnail',
      title: 'Thumbnail (Optional)',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'featured',
      title: 'Featured',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'lastReviewedAt',
      title: 'Last reviewed',
      type: 'date',
      description: 'Shown on the resource page so readers can judge how current the guide is.',
    }),
    defineField({
      name: 'reviewedBy',
      title: 'Reviewed by',
      type: 'reference',
      to: [{ type: 'author' }],
    }),
    defineField({
      name: 'relatedResources',
      title: 'Related resources',
      type: 'array',
      description: 'Optional. The page fills any gaps with guides from the same practice area.',
      of: [{ type: 'reference', to: [{ type: 'legalResource' }] }],
      validation: (Rule) => Rule.max(4),
    }),
    defineField({
      name: 'publishedAt',
      title: 'Published At',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
    }),
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'category',
      media: 'thumbnail',
    },
  },
});