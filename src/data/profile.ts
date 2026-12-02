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
   name: 'Luis Hiram Díaz',
   headline: 'Desarrollador de software / Arquitecto',
   about: [
      'Software Developer with 7+ years of experience building scalable React applications for enterprise environments, including global internal platforms at Bosch. Specialized in React, TypeScript, and modern frontend architecture, with strong experience designing reusable UI components and integrating with backend services.',
      'EJEMPLO: Segundo párrafo sobre mi trayectoria e intereses.',
   ],
   email: 'luishiram.ds@gmail.com',
   githubUrl: 'https://github.com/hdiaz017',
   linkedinUrl: 'https://www.linkedin.com/in/hdiaz017',
   cvPdfPath: '/Hiram_Diaz_resume.pdf',
};
