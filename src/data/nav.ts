export const sections = [
	{ id: 'sobre-mi', label: 'Sobre mí' },
	{ id: 'proyectos', label: 'Proyectos' },
	{ id: 'cv', label: 'CV' },
	{ id: 'contacto', label: 'Contacto' },
] as const;

export const projectLabels = {
	repo: 'Repositorio',
	demo: 'Demo',
} as const;

export const cvLabels = {
	experience: 'Experiencia',
	education: 'Educación',
	skills: 'Habilidades',
	download: 'Descargar CV (PDF)',
} as const;

export const contactLabels = {
	email: 'Email',
	github: 'GitHub',
	linkedin: 'LinkedIn',
} as const;
