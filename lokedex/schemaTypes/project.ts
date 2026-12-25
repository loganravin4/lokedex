import {defineField, defineType} from 'sanity'
import {orderRankField, orderRankOrdering} from '@sanity/orderable-document-list'

export default defineType({
  name: 'project',
  title: 'Project',
  type: 'document',
  orderings: [orderRankOrdering],
  fields: [
    orderRankField({type: 'project', newItemPosition: 'before'}),
    // Older docs still store this, and Studio flags it as unknown if undeclared
    defineField({
      name: 'order',
      title: 'Display Order',
      type: 'number',
      deprecated: {reason: 'Replaced by drag-and-drop ordering'},
      readOnly: true,
      hidden: true,
    }),
    defineField({
      name: 'name',
      title: 'Project Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'name',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      validation: (Rule) => Rule.required().max(400),
    }),
    defineField({
      name: 'shortDescription',
      title: 'Short Description',
      type: 'string',
      description: 'Brief description for homepage cards (100-150 characters)',
      validation: (Rule) => Rule.required().max(150),
    }),
    defineField({
      name: 'types',
      title: 'Project Types',
      type: 'array',
      of: [{type: 'string'}],
      options: {
        list: [
          {title: 'Frontend', value: 'frontend'},
          {title: 'Backend', value: 'backend'},
          {title: 'Full-Stack', value: 'fullstack'},
          {title: 'Machine Learning', value: 'ml'},
          {title: 'Embedded', value: 'embedded'},
          {title: 'AI', value: 'ai'},
          {title: 'Data', value: 'data'},
          {title: 'Mobile', value: 'mobile'},
          {title: 'DevOps', value: 'devops'},
          {title: 'Systems', value: 'systems'},
        ],
      },
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: 'techs',
      title: 'Technologies',
      type: 'array',
      of: [{type: 'string'}],
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: 'github',
      title: 'GitHub URL',
      type: 'url',
    }),
    defineField({
      name: 'link',
      title: 'Live Demo URL',
      type: 'url',
    }),
    defineField({
      name: 'featured',
      title: 'Featured Project',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'inProgress',
      title: 'Currently Working On',
      type: 'boolean',
      description: 'Lists this under "In Training" on the home page, which shows the first 3',
      initialValue: false,
    }),
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'description',
    },
  },
})