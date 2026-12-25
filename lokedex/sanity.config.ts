import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {orderableDocumentListDeskItem} from '@sanity/orderable-document-list'
import {schemaTypes} from './schemaTypes'

/** One document each, always stored with its type name as its ID. */
const SINGLETONS = [
  {type: 'profile', title: 'Profile'},
  {type: 'homePage', title: 'Home Page'},
  {type: 'pageCopy', title: 'Page Copy'},
]
const singletonTypes = SINGLETONS.map(({type}) => type)

const SINGLETON_ACTIONS = ['publish', 'discardChanges', 'restore']

export default defineConfig({
  name: 'default',
  title: 'Lokedex',

  projectId: 'lu0ab98o',
  dataset: 'production',

  plugins: [
    structureTool({
      structure: (S, context) =>
        S.list()
          .title('Content')
          .items([
            ...SINGLETONS.map(({type, title}) =>
              S.listItem()
                .id(type)
                .title(title)
                .child(S.document().schemaType(type).documentId(type).title(title)),
            ),
            S.divider(),
            orderableDocumentListDeskItem({
              type: 'project',
              title: 'Projects',
              S,
              context,
            }),
            // Untagged docs fall into "Work Experience" so nothing can go missing.
            orderableDocumentListDeskItem({
              type: 'experience',
              id: 'experience-work',
              title: 'Work Experience',
              filter: '(!defined(category) || category != "campus")',
              S,
              context,
            }),
            orderableDocumentListDeskItem({
              type: 'experience',
              id: 'experience-campus',
              title: 'Campus & Clubs',
              filter: 'category == "campus"',
              S,
              context,
            }),
            ...S.documentTypeListItems().filter(
              (item) => !['project', 'experience', ...singletonTypes].includes(item.getId() ?? ''),
            ),
          ]),
    }),
    visionTool(),
  ],

  schema: {
    types: schemaTypes,
  },

  document: {
    actions: (actions, {schemaType}) =>
      singletonTypes.includes(schemaType)
        ? actions.filter(({action}) => action && SINGLETON_ACTIONS.includes(action))
        : actions,
    newDocumentOptions: (options) =>
      options.filter(({templateId}) => !singletonTypes.includes(templateId)),
  },
})
