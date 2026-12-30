import { defineConfig } from 'astro/config';

// The project path follows the actual repository name, including any rename.
const [owner, repo] = (process.env.GITHUB_REPOSITORY || 'dgiovannelli/Casale-terraferma-').split('/');
export default defineConfig({
  output: 'static',
  site: 'https://' + owner + '.github.io',
  base: '/' + repo,
  trailingSlash: 'always',
  build: { format: 'directory' },
});
