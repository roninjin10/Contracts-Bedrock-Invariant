import { footer } from './footer'
import { nav } from './nav'
import { sidebar } from './sidebar'
import { socialLinks } from './socialLinks'
import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
	title: 'Bedrock Contracts',
	description: 'Forge and Echidna invariants for Optimism Bedrock contracts.',
	transformHead({ pageData, siteData }) {
		if (pageData.isNotFound) return [['meta', { name: 'robots', content: 'noindex' }]]
		const path = pageData.relativePath.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '.html')
		const url = new URL(path, 'https://contracts-bedrock-invariant.vercel.app/').href
		const title = pageData.title ? `${pageData.title} · Bedrock Contracts` : siteData.title
		const description = pageData.description || siteData.description
		const image = new URL('/social.png', url).href
		return [
			['link', { rel: 'canonical', href: url }],
			['meta', { property: 'og:type', content: 'website' }],
			['meta', { property: 'og:site_name', content: siteData.title }],
			['meta', { property: 'og:title', content: title }],
			['meta', { property: 'og:description', content: description }],
			['meta', { property: 'og:url', content: url }],
			['meta', { property: 'og:image', content: image }],
			['meta', { property: 'og:image:width', content: '1200' }],
			['meta', { property: 'og:image:height', content: '630' }],
			['meta', { property: 'og:image:alt', content: 'Bedrock — Contract invariants for Optimism' }],
			['meta', { name: 'twitter:card', content: 'summary_large_image' }],
			['meta', { name: 'twitter:image', content: image }],
		]
	},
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
