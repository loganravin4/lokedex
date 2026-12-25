import {defineArrayMember, defineField, defineType} from 'sanity'
import type {PokeType} from '../../src/lib/pokeTypes'

const POKE_TYPES: PokeType[] = [
  'normal',
  'fire',
  'water',
  'electric',
  'grass',
  'ice',
  'fighting',
  'poison',
  'ground',
  'flying',
  'psychic',
  'bug',
  'rock',
  'ghost',
  'dragon',
  'dark',
  'steel',
  'fairy',
]

export default defineType({
  name: 'homePage',
  title: 'Home Page',
  type: 'document',
  fields: [
    defineField({
      name: 'titles',
      title: 'Rotating Titles',
      type: 'array',
      of: [defineArrayMember({type: 'string'})],
      description: 'Typed out on the trainer card in a random order',
      validation: (Rule) => Rule.required().min(1).unique(),
    }),
    defineField({name: 'welcome', title: 'Welcome Text', type: 'richText'}),
    defineField({name: 'techStackBlurb', title: 'Tech Stack Blurb', type: 'string'}),
    defineField({
      name: 'techStack',
      title: 'Tech Stack',
      type: 'array',
      description: 'Multiples of 12 fill every row evenly at all screen sizes',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({
              name: 'name',
              title: 'Technology',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'type',
              title: 'Pokémon Type',
              type: 'string',
              description: 'Sets the color and label',
              options: {list: POKE_TYPES},
              validation: (Rule) => Rule.required(),
            }),
          ],
          preview: {select: {title: 'name', subtitle: 'type'}},
        }),
      ],
    }),
    defineField({name: 'projectsBlurb', title: 'Featured Projects Blurb', type: 'string'}),
    defineField({name: 'bio', title: 'About the Trainer', type: 'richText'}),
  ],
  preview: {
    prepare: () => ({title: 'Home Page'}),
  },
})
