import { defineType, defineField } from 'sanity'

export default defineType({
    name: 'cta',
    title: 'Call to Action (CTA)',
    type: 'object',
    fields: [
        defineField({
            name: 'type',
            title: 'Tipo de CTA',
            type: 'string',
            options: {
                list: [
                    { title: 'Captar Cuidadores', value: 'capture_sitter' },
                    { title: 'Captar Adiestradores', value: 'capture_trainer' },
                    { title: 'Reportar Caso (Ayuda/SOS)', value: 'report_case' },
                    { title: 'Buscar Servicios', value: 'services_search' },
                    { title: 'Adoptar Mascota', value: 'adopt_pet' },
                    { title: 'Enlace Externo', value: 'external' },
                ],
            },
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'text',
            title: 'Texto del Botón',
            type: 'string',
            initialValue: '¡Quiero participar!',
        }),
        defineField({
            name: 'url',
            title: 'URL Manual (Solo para Enlace Externo)',
            type: 'url',
            hidden: ({ parent }) => parent?.type !== 'external',
        }),
    ],
})
