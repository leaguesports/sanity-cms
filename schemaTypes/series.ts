import {defineArrayMember, defineField, defineType} from 'sanity'

export default defineType({
  name: 'series',
  title: 'Series',
  type: 'document',
  description: 'A competition such as the URC. Shown at /series/<slug>.',
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      description: "Must match the Series value on this competition's events.",
      options: {
        source: 'name',
        maxLength: 96,
      },
    }),
    defineField({
      name: 'sport',
      title: 'Sport',
      type: 'reference',
      to: [{type: 'sport'}],
    }),
    defineField({
      name: 'shortName',
      title: 'Short name',
      type: 'string',
      description: 'Used on buttons and small labels, e.g. URC.',
      validation: (rule) => rule.max(16),
    }),
    defineField({
      name: 'season',
      title: 'Season',
      type: 'string',
      description: 'e.g. 2026/27',
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 3,
      description: 'One or two sentences under the page heading.',
      validation: (rule) => rule.max(280),
    }),
    defineField({
      name: 'standings',
      title: 'Table',
      type: 'array',
      description: 'League table, top first. Leave empty to hide the table.',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'standingRow',
          fields: [
            defineField({name: 'team', title: 'Team', type: 'reference', to: [{type: 'team'}]}),
            defineField({name: 'played', title: 'Played', type: 'number'}),
            defineField({name: 'won', title: 'Won', type: 'number'}),
            defineField({name: 'points', title: 'Points', type: 'number'}),
          ],
          preview: {
            select: {team: 'team.name', points: 'points'},
            prepare({team, points}) {
              return {title: team ?? 'Team', subtitle: points != null ? `${points} pts` : undefined}
            },
          },
        }),
      ],
    }),
  ],
})
