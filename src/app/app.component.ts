import { DOCUMENT, isPlatformBrowser, PlatformLocation } from '@angular/common';
import {
	ChangeDetectionStrategy,
	Component,
	computed,
	effect,
	inject,
	PendingTasks,
	PLATFORM_ID,
	signal,
} from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { TranslateService } from '@ngx-translate/core';
import { firstValueFrom } from 'rxjs';
import { AboutComponent } from './about/about.component';
import { ExperienceTimelineComponent } from './experience/experience-timeline.component';
import { HrComponent } from './hr/hr.component';
import { ProjectList } from './projectList/list.component';
import { ButtonsBarComponent } from './shared/buttons-bar/buttons-bar.component';
import { contactButtons } from './shared/contactButtons';
import { HeadingComponent } from './shared/heading/heading.component';
import { applySeo, type Language, languagePath } from './shared/seo';
import { ToolbarComponent } from './toolbar/toolbar.component';

@Component({
	selector: 'app-root',
	templateUrl: './app.component.html',
	styleUrls: ['./app.component.sass'],
	changeDetection: ChangeDetectionStrategy.Eager,
	imports: [
		ToolbarComponent,
		AboutComponent,
		HeadingComponent,
		ProjectList,
		HrComponent,
		ExperienceTimelineComponent,
		ButtonsBarComponent,
	],
})
export class AppComponent {
	private translateService = inject(TranslateService);
	private document = inject(DOCUMENT);
	private isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
	private supportedLanguages: Language[] = ['en', 'pl'];
	private pathname = inject(PlatformLocation).pathname;

	language = signal<Language>(
		this.pathname.split('/')[1] === 'pl' ? 'pl' : 'en',
	);
	nextLanguage = computed<Language>(() =>
		this.language() === 'pl' ? 'en' : 'pl',
	);
	nextLanguageUrl = computed(() => languagePath(this.nextLanguage()));
	flag = computed(() => `./assets/${this.nextLanguage()}.svg`);
	translated = computed(() => this.language() !== 'en');

	darkMode = signal(false);
	contactButtons = contactButtons;

	constructor() {
		applySeo(this.language(), this.document, inject(Title), inject(Meta));

		if (this.language() !== 'en') {
			const language = this.language();
			inject(PendingTasks).run(() =>
				firstValueFrom(this.translateService.use(language)),
			);
		}

		if (!this.isBrowser) return;

		const browserLanguage = navigator.language.split('-')[0];
		const lsLang = localStorage.getItem('lang');

		const preferredLanguage = [lsLang, browserLanguage].find(
			(lang) => !!lang && this.supportedLanguages.includes(lang as Language),
		);

		if (
			this.pathname === '/' &&
			preferredLanguage &&
			preferredLanguage !== this.language()
		) {
			location.replace(languagePath(preferredLanguage as Language));
			return;
		}

		const lsDark = localStorage.getItem('darkMode');
		const sysDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

		if (lsDark) {
			this.darkMode.set(lsDark === 'true');
		} else {
			this.darkMode.set(sysDark);
		}

		effect(() => {
			if (this.darkMode()) {
				this.document.documentElement.classList.add('dark');
				localStorage.setItem('darkMode', 'true');
			} else {
				this.document.documentElement.classList.remove('dark');
				localStorage.setItem('darkMode', 'false');
			}
		});
	}

	toggleDarkMode() {
		this.darkMode.update((v) => !v);
	}

	toggleLanguage() {
		localStorage.setItem('lang', this.nextLanguage());
	}

	secret() {
		location.reload();
	}
}
