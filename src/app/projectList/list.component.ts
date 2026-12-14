import {
	ChangeDetectionStrategy,
	Component,
	inject,
	type OnInit,
} from '@angular/core';
import { ProjectsService } from '../projects.service';
import type { ProjectInfo } from '../shared/types';
import { ProjectComponent } from './project/project.component';

@Component({
	selector: 'app-list',
	templateUrl: './list.component.html',
	changeDetection: ChangeDetectionStrategy.Eager,
	imports: [ProjectComponent],
})
export class ProjectList implements OnInit {
	private projectsService = inject(ProjectsService);

	withImages: ProjectInfo[] = [];
	withoutImages: ProjectInfo[] = [];

	ngOnInit(): void {
		const projects = this.projectsService.getProjectsInfo();
		this.withImages = projects.filter((p) => p.images.length > 0);
		this.withoutImages = projects.filter((p) => p.images.length === 0);
	}
}
