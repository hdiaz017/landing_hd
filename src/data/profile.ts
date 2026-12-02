// TODO: replace every EJEMPLO value with real data before deploying (step 12).
export interface Profile {
	name: string;
	headline: string;
	about: string[]; // one entry per paragraph
	email: string;
	githubUrl: string;
	linkedinUrl: string;
	cvPdfPath: string;
}

export const profile: Profile = {
	name: 'EJEMPLO: Nombre Apellido',
	headline: 'EJEMPLO: Desarrollador de software',
	about: [
		'EJEMPLO: Primer párrafo sobre mí.',
		'EJEMPLO: Segundo párrafo sobre mi trayectoria e intereses.',
	],
	email: 'ejemplo@example.com',
	githubUrl: 'https://github.com/ejemplo',
	linkedinUrl: 'https://www.linkedin.com/in/ejemplo',
	cvPdfPath: '/cv-es.pdf',
};
