import {defineArrayMember, defineField, defineType} from 'sanity'

export default defineType({
  name: 'event',
  title: 'Event',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
    }),
    defineField({
      name: 'previousSlugs',
      title: 'Previous slugs',
      type: 'array',
      description: 'Old URL slugs listed here 301 to the current slug.',
      of: [defineArrayMember({type: 'string'})],
    }),
    defineField({
      name: 'heroImage',
      title: 'Match photo',
      type: 'image',
      description:
        'Shown behind the featured match card and the event page header. Use a photo you have the rights to (no club crests). Falls back to the sport image.',
      options: {hotspot: true},
    }),
    defineField({
      name: 'series',
      title: 'Series',
      type: 'string',
      options: {
        list: [
          {
            title: 'Formula 1',
            value: 'f1',
          },
          {
            title: 'Six Nations',
            value: 'six-nations',
          },
          {
            title: 'MotoGP',
            value: 'moto-gp',
          },
          {
            title: 'Rugby',
            value: 'rugby',
          },
          {title: 'United Rugby Championship', value: 'united-rugby-championship'},
          {title: 'Champions Cup', value: 'champions-cup'},
          {title: 'The Rugby Championship', value: 'rugby-championship'},
          {title: 'Currie Cup', value: 'currie-cup'},
          {title: 'Premier League', value: 'premier-league'},
          {title: 'Premier Soccer League', value: 'premier-soccer-league'},
          {title: 'SA20', value: 'sa20'},
        ],
      },
      description:
        'The competition. Each value gets its own page at /series/<value> once it has games. Use "Rugby" only for one-off tests.',
    }),
    defineField({
      name: 'homeScore',
      title: 'Home score',
      type: 'number',
      description: 'Final score. Fill in after the game to show it under Results.',
      validation: (rule) => rule.min(0).integer(),
    }),
    defineField({
      name: 'awayScore',
      title: 'Away score',
      type: 'number',
      validation: (rule) => rule.min(0).integer(),
    }),
    defineField({
      name: 'f1Details',
      title: 'F1 Details',
      type: 'object',
      hidden: ({parent}) => parent.series !== 'f1',
      fields: [
        defineField({
          name: 'description',
          title: 'Description',
          type: 'blockContent',
        }),
        defineField({
          name: 'round',
          title: 'Round',
          type: 'number',
        }),
        defineField({
          name: 'dateTime',
          title: 'Date Time',
          type: 'datetime',
        }),
        defineField({
          name: 'track',
          title: 'Track',
          type: 'string',
        }),
        defineField({
          name: 'laps',
          title: 'Laps',
          type: 'number',
        }),
        defineField({
          name: 'distance',
          title: 'Distance (km)',
          type: 'number',
        }),
        defineField({
          name: 'raceResults',
          title: 'Race Results',
          type: 'array',
          of: [
            {
              type: 'object',
              name: 'resultEntry',
              fields: [
                {
                  name: 'position',
                  title: 'Position',
                  type: 'number',
                  validation: (Rule) => Rule.required().min(1).integer(),
                },
                {
                  name: 'driver',
                  title: 'Driver',
                  type: 'string',
                  validation: (Rule) => Rule.required(),
                },
                {
                  name: 'team',
                  title: 'Team / Constructor',
                  type: 'string',
                },
                {
                  name: 'carNumber',
                  title: 'Car Number',
                  type: 'number',
                },
                {
                  name: 'gap',
                  title: 'Gap',
                  type: 'string',
                  description: 'e.g. "+5.234" or "DNF"',
                },
                {
                  name: 'points',
                  title: 'Points',
                  type: 'number',
                },
                {
                  name: 'status',
                  title: 'Status',
                  type: 'string',
                  options: {
                    list: [
                      {title: 'Finished', value: 'finished'},
                      {title: 'DNF', value: 'dnf'},
                      {title: 'DSQ', value: 'dsq'},
                      {title: 'DNS', value: 'dns'},
                      {title: 'Other', value: 'other'},
                    ],
                  },
                },
                {
                  name: 'fastestLap',
                  title: 'Fastest Lap',
                  type: 'boolean',
                  initialValue: false,
                },
              ],
              preview: {
                select: {position: 'position', driver: 'driver'},
                prepare({position, driver}) {
                  return {
                    title: `P${position} – ${driver ?? 'TBD'}`,
                  }
                },
              },
            },
          ],
          options: {
            sortable: true,
          },
        }),
      ],
    }),
  ],
})
