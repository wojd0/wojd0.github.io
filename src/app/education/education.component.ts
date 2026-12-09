import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { HeadingComponent } from '../shared/heading/heading.component';
import { EducationTimelineComponent } from './education-timeline/education-timeline.component';

@Component({
	selector: 'app-education',
	imports: [HeadingComponent, EducationTimelineComponent],
	changeDetection: ChangeDetectionStrategy.Eager,
	template: `
		<section id="education">
			@defer (on viewport; hydrate on viewport; hydrate when this.translated()) {
				<app-heading text="about.education" class="block mt-28 lg:mt-36 mb-14"></app-heading>
				<app-education-timeline class="block py-16 mt-52 md:mt-32"></app-education-timeline>
			} @placeholder {
				<div class="h-96"></div>
			}
		</section>
	`,
})
export class EducationComponent {
	translated = input(false);
}
