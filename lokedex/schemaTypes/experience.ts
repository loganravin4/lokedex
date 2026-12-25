import {defineField, defineType} from 'sanity'
import {orderRankField, orderRankOrdering} from '@sanity/orderable-document-list'

export default defineType({
  name: 'experience',
  title: 'Experience',
  type: 'document',
  orderings: [orderRankOrdering],
  fields: [
    orderRankField({type: 'experience', newItemPosition: 'before'}),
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
      name: 'title',
      title: 'Job Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'company',
      title: 'Company',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      description: 'Which section of the Experience page this shows up in',
      options: {
        list: [
          {title: 'Work Experience', value: 'work'},
          {title: 'Campus & Clubs', value: 'campus'},
        ],
        layout: 'radio',
      },
      initialValue: 'work',
    }),
    defineField({
      name: 'companyWebsite',
      title: 'Company Website',
      type: 'url',
    }),
    defineField({
      name: 'companyLogo',
      title: 'Company Logo',
      type: 'image',
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: 'location',
      title: 'Location',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'startDate',
      title: 'Start Date',
      type: 'date',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'endDate',
      title: 'End Date',
      type: 'date',
      description: 'Leave empty if ongoing. The role stops showing as current after this date.',
    }),
    // Older docs still store this, and Studio flags it as unknown if undeclared
    defineField({
      name: 'current',
      title: 'Currently Working Here',
      type: 'boolean',
      deprecated: {reason: 'The end date now decides whether a role is current'},
      readOnly: true,
      hidden: true,
    }),
    defineField({
      name: 'description',
      title: 'Role Description',
      type: 'array',
      of: [{type: 'string'}],
      description: 'Bullet points describing your role and achievements',
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: 'projects',
      title: 'Projects',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {name: 'name', type: 'string', title: 'Project Name'},
            {name: 'description', type: 'text', title: 'Description', validation: (Rule) => Rule.min(1)},
            {name: 'techs', type: 'array', of: [{type: 'string'}], title: 'Technologies'},
            {name: 'link', type: 'url', title: 'Live Demo URL'},
            {name: 'github', type: 'url', title: 'GitHub URL'},
            {
              name: 'image',
              type: 'image',
              title: 'Project Image',
              options: {
                hotspot: true,
              },
            },
          ],
        },
      ],
    }),
  ],
  preview: {
    select: {
      title: 'title',
      company: 'company',
      startDate: 'startDate',
      endDate: 'endDate',
    },
    prepare({title, company, startDate, endDate}) {
      return {
        title,
        subtitle: `${company} · ${startDate} – ${endDate ?? 'Present'}`,
      }
    },
  },
})