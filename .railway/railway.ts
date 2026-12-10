import { defineRailway, github, project, service } from 'railway/iac'

export const partial = 'website-backend'

export default defineRailway(() => {
  const websiteBackend = service('website-backend', {
    source: github('shapeshift/website-backend', { branch: 'main', checkSuites: true }),
    build: {
      builder: 'RAILPACK',
      buildCommand: 'yarn install --immutable && yarn build',
      watchPatterns: ['src/**', 'config/**', 'database/**', 'package.json', 'yarn.lock'],
    },
    deploy: {
      startCommand: 'yarn start',
      healthcheckPath: '/_health',
      restartPolicyType: 'ALWAYS',
      multiRegionConfig: { 'us-west2': { numReplicas: 1 } },
    },
  })

  // railway@3.20.3 types lack `variables`, which the CLI reads; a non-literal skips the excess-property check
  const definition = { variables: { managed: false }, resources: [websiteBackend] }

  return project('website-backend', definition)
})
