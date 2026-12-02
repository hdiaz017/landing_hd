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
   headline: 'Product Engineer | AI-Powered Applications',
   about: [
      'Product Engineer with 6+ years of experience building scalable enterprise applications, including global internal platforms and fleet management systems at Bosch. Strong expertise in React, TypeScript, and modern frontend architecture, specializing in reusable component development, application performance optimization, and maintainable software solutions.',
      'Experienced in collaborating with cross-functional engineering teams to deliver end-to-end product experiences. Expanding into AI engineering through hands-on development of LLM-powered applications using OpenAI and Anthropic APIs, alongside personal projects involving automation, financial applications, and full-stack product development.',
   ],
   email: 'luishiram.ds@gmail.com',
   githubUrl: 'https://github.com/hdiaz017',
   linkedinUrl: 'https://www.linkedin.com/in/hdiaz017',
   cvPdfPath: '/Hiram_Diaz_resume.pdf',
};
