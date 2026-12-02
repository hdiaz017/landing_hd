// TODO: replace every EJEMPLO value with real data before deploying (step 12).
export interface Experience {
   role: string;
   company: string;
   period: string;
   bullets: string[];
}

export interface SkillGroup {
   group: string;
   items: string[];
}

export interface CV {
   experience: Experience[];
   skills: SkillGroup[];
}

export const cv: CV = {
   experience: [
      {
         role: 'FrontEnd Developer',
         company: 'Robert Bosch',
         period: '2021 – 2025',
         bullets: [
            'Worked on internal enterprise platforms used by Bosch teams worldwide',
            'Developed scalable React components for enterprise web applications used by global teams',
            'Built modular UI features using React, TypeScript, Redux Toolkit, and modern frontend libraries',
         ],
      },
      {
         role: 'Web Developer',
         company: 'Robert Bosch',
         period: '2019 – 2021',
         bullets: [
            'Worked on internal service automation systems based on Cisco Prime Service Catalog.',
            'Developed services used by global Bosch customers inside the enterprise platform',
         ],
      },
   ],
   skills: [
      { group: 'Lenguajes', items: ['TypeScript', 'Go'] },
      {
         group: 'Herramientas',
         items: [
            'Astro',
            'React',
            'Node/Express',
            'Redux',
            'Zustand',
            'Vitest',
            'Git',
            'Claude Code',
         ],
      },
   ],
};
