import {defineArrayMember, defineField, defineType} from 'sanity'

export default defineType({
  name: 'profile',
  title: 'Profile',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Full Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'headshot',
      title: 'Headshot',
      type: 'image',
      description: 'Shown as a square; set the hotspot to control the crop',
      options: {hotspot: true},
    }),
    defineField({
      name: 'tagline',
      title: 'Footer Tagline',
      type: 'string',
      description: 'Follows your name in the footer',
    }),
    defineField({name: 'school', title: 'School', type: 'string'}),
    defineField({
      name: 'major',
      title: 'Major',
      type: 'string',
      description: 'Shown on the trainer card',
    }),
    defineField({
      name: 'degree',
      title: 'Full Degree Name',
      type: 'string',
      description: 'Shown in the Education section',
    }),
    defineField({
      name: 'graduation',
      title: 'Graduation',
      type: 'string',
      description: 'For example, May 2027',
    }),
    defineField({
      name: 'gpa',
      title: 'GPA',
      type: 'string',
      description: 'Just the number; the site adds "/ 4.0". Leave empty to hide it.',
    }),
    defineField({
      name: 'extraStats',
      title: 'Extra Trainer Card Rows',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({
              name: 'label',
              title: 'Label',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'value',
              title: 'Value',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
          ],
          preview: {select: {title: 'label', subtitle: 'value'}},
        }),
      ],
    }),
    defineField({
      name: 'email',
      title: 'Email',
      type: 'string',
      validation: (Rule) => Rule.required().email(),
    }),
    defineField({
      name: 'github',
      title: 'GitHub URL',
      type: 'url',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'linkedin',
      title: 'LinkedIn URL',
      type: 'url',
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: {title: 'name', media: 'headshot'},
  },
})
