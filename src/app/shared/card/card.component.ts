import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';

@Component({
	selector: 'app-card',
	templateUrl: './card.component.html',
	changeDetection: ChangeDetectionStrategy.Eager,
	imports: [TranslateModule],
	host: { class: 'block' },
})
export class CardComponent {
	meta = input<string[]>([]);
	title = input.required<string>();
	subtitle = input<string>();
	description = input<string[]>([]);
	tags = input<string[]>([]);
	tagsLead = input<string>();
}
