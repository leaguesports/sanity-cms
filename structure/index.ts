import type {StructureResolver} from 'sanity/structure'

const HIGHLIGHTED_TYPES = ['guide', 'special']

/**
 * Explicit Guides and Specials lists for Studio UI.
 * Other types stay on the default lists.
 */
export const structure: StructureResolver = (S) =>
  S.list()
    .title('Content')
    .items([
      S.listItem()
        .title('Guides')
        .id('guides')
        .schemaType('guide')
        .child(S.documentTypeList('guide').title('Guides')),
      S.listItem()
        .title('Specials')
        .id('specials')
        .schemaType('special')
        .child(S.documentTypeList('special').title('Specials')),
      S.divider(),
      ...S.documentTypeListItems().filter(
        (listItem) => !HIGHLIGHTED_TYPES.includes(listItem.getId() ?? ''),
      ),
    ])
