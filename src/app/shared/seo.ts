import type { Meta, Title } from '@angular/platform-browser';

export type Language = 'en' | 'pl';

const origin = 'https://wojciech-duda.com';

const seo: Record<
	Language,
	{ path: string; locale: string; title: string; description: string }
> = {
	en: {
		path: '/',
		locale: 'en_US',
		title: 'Wojciech Duda | Software Developer – Portfolio',
		description:
			'Portfolio of Wojciech Duda – Software Developer working with Angular and TypeScript. I like solving challenges that need technical thinking and creativity. See my projects and experience.',
	},
	pl: {
		path: '/pl/',
		locale: 'pl_PL',
		title: 'Wojciech Duda | Software Developer – Portfolio',
		description:
			'Portfolio Wojciecha Dudy – Software Developera pracującego z Angularem i TypeScriptem. Lubię rozwiązywać problemy wymagające technicznego myślenia i kreatywności. Zobacz moje projekty i doświadczenie.',
	},
};

export const languagePath = (language: Language) => seo[language].path;

export function applySeo(
	language: Language,
	document: Document,
	title: Title,
	meta: Meta,
) {
	const { path, locale, description } = seo[language];
	const url = `${origin}${path}`;

	document.documentElement.lang = language;
	title.setTitle(seo[language].title);
	meta.updateTag({ name: 'description', content: description });
	meta.updateTag({ property: 'og:url', content: url });
	meta.updateTag({ property: 'og:description', content: description });
	meta.updateTag({ property: 'og:locale', content: locale });
	meta.updateTag({ name: 'twitter:url', content: url });
	meta.updateTag({ name: 'twitter:description', content: description });
	document.querySelector('link[rel="canonical"]')?.setAttribute('href', url);
}
