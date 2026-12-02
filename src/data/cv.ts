// TODO: replace every EJEMPLO value with real data before deploying (step 12).
export interface Experience {
	role: string;
	company: string;
	period: string;
	bullets: string[];
}

export interface Education {
	title: string;
	institution: string;
	period: string;
}

export interface SkillGroup {
	group: string;
	items: string[];
}

export interface CV {
	experience: Experience[];
	education: Education[];
	skills: SkillGroup[];
}

export const cv: CV = {
	experience: [
		{
			role: 'EJEMPLO: Puesto',
			company: 'EJEMPLO: Empresa',
			period: '2022 – Actualidad',
			bullets: ['EJEMPLO: Logro o responsabilidad principal.'],
		},
	],
	education: [
		{
			title: 'EJEMPLO: Título',
			institution: 'EJEMPLO: Institución',
			period: '2018 – 2022',
		},
	],
	skills: [
		{ group: 'Lenguajes', items: ['TypeScript', 'JavaScript'] },
		{ group: 'Herramientas', items: ['Astro', 'Git'] },
	],
};
