/**
 * Partial information about Github repository
 */
export interface Repo {
	[key: string]: unknown;
	topics: string[];
	/**
	 * user/repo
	 */
	full_name: string;
	html_url: string;
}

/**
 * Informations about project stored in the .forprotfolio file
 */
export interface ProjectInfo {
	name: string;
	year?: number;
	website?: string;
	images: Image[];
	interactions: Omit<InteractionButton, 'icon'>[];
	enabled: boolean;
}

/**
 * Interaction with project (technology, framework, homepage)
 */
export interface InteractionButton {
	name: string;
	icon: string;
	url: string;
	target?: string;
}

/**
 * Image featured in a project information
 */
export interface Image {
	alt: string;
	src: string;
	width: number;
	height: number;
	full?: string;
}
