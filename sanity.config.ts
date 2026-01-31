import { defineConfig } from 'sanity'
import { deskTool } from 'sanity/desk'
import { schemaTypes } from './schemas'

export default defineConfig({
  name: 'default',
  title: 'Galileo Pet House Blog',

  projectId: 'budnts3p',
  dataset: 'production_galileo',

  plugins: [deskTool()],

  schema: {
    types: schemaTypes,
  },
})
