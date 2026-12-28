import { footer } from './footer'
import { nav } from './nav'
import { sidebar } from './sidebar'
import { socialLinks } from './socialLinks'
import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
	title: 'Bedrock Contracts',
	description: 'Forge and Echidna invariants for Optimism Bedrock contracts.',
	// https://vitepress.dev/reference/default-theme-config
	themeConfig: {
		nav,
		footer,
		sidebar,
		socialLinks,
		editLink: {
			pattern: 'https://github.com/roninjin10/Contracts-Bedrock-Invariant/edit/main/:path',
			text: 'Edit this page on GitHub',
		},
	},
})
