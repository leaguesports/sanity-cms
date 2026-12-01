import {defineField, defineType, type ValidationContext} from 'sanity'

/**
 * Venue specials. Field names are the contract for the landing-page specials query.
 * A blank `event` means the offer applies to any screening at `venue` between
 * `startsAt` and `endsAt`.
 */

const E164_PATTERN = /^\+[1-9]\d{1,14}$/

const CONTACT_WARNING = 'Add a booking URL or a WhatsApp number so visitors can book this special.'

type SpecialFields = {
  bookingUrl?: string
  whatsappNumber?: string
  startsAt?: string
}

function trimmed(value: unknown) {
  return typeof value === 'string' ? value.trim() : ''
}

function contactWarning(field: 'bookingUrl' | 'whatsappNumber') {
  return (value: unknown, context: ValidationContext) => {
    const doc = context.document as SpecialFields | undefined
    const booking = field === 'bookingUrl' ? trimmed(value) : trimmed(doc?.bookingUrl)
    const whatsapp = field === 'whatsappNumber' ? trimmed(value) : trimmed(doc?.whatsappNumber)
    if (booking || whatsapp) return true
    return CONTACT_WARNING
  }
}

function formatWhen(value?: string) {
  if (!value) return undefined
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value
  return new Intl.DateTimeFormat('en-ZA', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(date)
}

export default defineType({
  name: 'special',
  title: 'Special',
  type: 'document',
  description:
    'A venue offer for a date range. Leave event blank when it applies to any screening at that venue.',
  fields: [
    defineField({
      name: 'venue',
      title: 'Venue',
      type: 'reference',
      to: [{type: 'venue'}],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'event',
      title: 'Event',
      type: 'reference',
      description:
        'Optional. Leave blank when this special applies to any screening at the venue during its dates.',
      to: [{type: 'event'}],
    }),
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'offer',
      title: 'Offer text',
      type: 'text',
      rows: 3,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'startsAt',
      title: 'Starts at',
      type: 'datetime',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'endsAt',
      title: 'Ends at',
      type: 'datetime',
      description: 'Must be after the start.',
      validation: (rule) =>
        rule.required().custom((endsAt, context) => {
          const startsAt = (context.document as SpecialFields | undefined)?.startsAt
          if (!endsAt || !startsAt) return true
          if (new Date(endsAt).getTime() <= new Date(startsAt).getTime()) {
            return 'Must be after the start'
          }
          return true
        }),
    }),
    defineField({
      name: 'image',
      title: 'Image',
      type: 'image',
      description: 'Optional photo for the special.',
      options: {hotspot: true},
      fields: [
        defineField({
          name: 'alt',
          title: 'Alt text',
          type: 'string',
          validation: (rule) => rule.required().error('Alt text is required'),
        }),
      ],
    }),
    defineField({
      name: 'bookingUrl',
      title: 'Booking URL',
      type: 'url',
      description: 'Optional http or https booking link.',
      validation: (rule) => [
        rule.uri({scheme: ['http', 'https']}),
        rule.custom(contactWarning('bookingUrl')).warning(),
      ],
    }),
    defineField({
      name: 'whatsappNumber',
      title: 'WhatsApp number',
      type: 'string',
      description: 'Optional E.164 number, for example +27821234567.',
      validation: (rule) => [
        rule.custom((value) => {
          if (!value) return true
          if (!E164_PATTERN.test(value)) {
            return 'Use E.164 format, for example +27821234567'
          }
          return true
        }),
        rule.custom(contactWarning('whatsappNumber')).warning(),
      ],
    }),
  ],
  preview: {
    select: {
      title: 'title',
      venueName: 'venue.name',
      startsAt: 'startsAt',
      endsAt: 'endsAt',
      media: 'image',
    },
    prepare({title, venueName, startsAt, endsAt, media}) {
      const start = formatWhen(startsAt)
      const end = formatWhen(endsAt)
      const dates = start && end ? `${start} – ${end}` : start || end
      const subtitle = [venueName, dates].filter(Boolean).join(' · ')
      return {
        title: title || 'Untitled special',
        subtitle,
        media,
      }
    },
  },
})
