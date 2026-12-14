import { Injectable } from '@angular/core';
import projects from '../assets/projects.json';
import type { ProjectInfo } from './shared/types';

@Injectable({
	providedIn: 'root',
})
export class ProjectsService {
	getProjectsInfo() {
		return projects as ProjectInfo[];
	}
}
