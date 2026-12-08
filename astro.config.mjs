// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

const group = (label, ar, dir, pages) => ({ label, translations: { ar }, items: pages.map((page) => ({ slug: `${dir}/${page}` })) });

export default defineConfig({
	integrations: [
		starlight({
			title: 'Mapit',
			description: 'A living map of your Laravel app.',
			defaultLocale: 'root',
			locales: {
				root: { label: 'English', lang: 'en' },
				ar: { label: 'العربية', lang: 'ar', dir: 'rtl' },
			},
			customCss: ['./src/styles/custom.css'],
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/abdullahdheir/mapit' }],
			sidebar: [
				group('Getting Started', 'البداية', 'getting-started', ['installation', 'first-scan', 'reading-the-map', 'editor-links']),
				group('Guides', 'أدلة عملية', 'guides', ['ai-built-project', 'returning-after-months', 'broken-links', 'onboarding']),
				group('How it works', 'كيف يعمل', 'how-it-works', ['evidence', 'runtime-and-static', 'what-mapit-reads', 'privacy']),
				group('Reference', 'المرجع', 'reference', ['cli', 'graph-schema', 'json-output', 'coverage']),
				group('Accuracy & Limitations', 'الدقة والحدود', 'accuracy', ['numbers', 'known-issues']),
				group('Project', 'المشروع', 'project', ['roadmap', 'changelog', 'contributing', 'faq']),
			],
		}),
	],
});
