import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { CardComponent } from '../../shared/card/card.component';
import { LightboxComponent } from '../../shared/lightbox/lightbox.component';
import { localizedArray } from '../../shared/localizedArray';
import type { ProjectInfo } from '../../shared/types';

@Component({
	selector: 'app-project',
	templateUrl: './project.component.html',
	changeDetection: ChangeDetectionStrategy.Eager,
	imports: [
		TranslateModule,
		LightboxComponent,
		NgOptimizedImage,
		CardComponent,
	],
})
export class ProjectComponent {
	protected readonly localizedArray = localizedArray();
	@Input() project!: ProjectInfo;

	get tags(): string[] {
		return this.project.interactions?.map((i) => i.name) ?? [];
	}
}
