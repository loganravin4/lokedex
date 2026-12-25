import {defineArrayMember, defineType} from 'sanity'

/** Paragraphs only, since the site supplies its own headings. */
export default defineType({
  name: 'richText',
  title: 'Rich Text',
  type: 'array',
  of: [
    defineArrayMember({
      type: 'block',
      styles: [{title: 'Paragraph', value: 'normal'}],
      lists: [],
      marks: {
        decorators: [
          {title: 'Bold', value: 'strong'},
          {
            title: 'Red',
            value: 'red',
            icon: () => <span style={{color: '#C6272B', fontWeight: 700}}>R</span>,
            component: ({children}) => <span style={{color: '#C6272B'}}>{children}</span>,
          },
          {
            title: 'Pixel Font',
            value: 'pixel',
            icon: () => <span style={{fontFamily: 'monospace'}}>Px</span>,
            component: ({children}) => <span style={{fontFamily: 'monospace'}}>{children}</span>,
          },
        ],
        annotations: [
          {
            name: 'link',
            title: 'Link',
            type: 'object',
            fields: [
              {
                name: 'href',
                title: 'URL',
                type: 'url',
                validation: (Rule) =>
                  Rule.required().uri({allowRelative: true, scheme: ['http', 'https', 'mailto']}),
              },
            ],
          },
        ],
      },
    }),
  ],
})
