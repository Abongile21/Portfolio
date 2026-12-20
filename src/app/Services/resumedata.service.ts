import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ResumeDataService {
  readonly seekingRoles = [
    'Graduate Software Engineer',
    'Junior Software Engineer',
    'Software Engineer',
    'Graduate Software Developer',
    'Junior Software Developer',
    'Full-Stack Developer',
    'Full-Stack Software Engineer',
    'Frontend Developer',
    'Backend Developer',
    'Web Developer',
    'Application Developer',
    'API Developer',
    'Angular Developer',
    'TypeScript Developer',
    '.NET Developer',
    'ASP.NET Core Developer',
    'C# Developer',
    '.NET MAUI Developer',
    'Cloud Application Developer',
    'Software Engineering Intern'
  ];

  private resumeData = {
    name: 'ABONGILE NYAKATYA',
    title: 'FULL-STACK SOFTWARE ENGINEER',
    contact: {
      phone: '074-915-8949',
      email: 'abongiletheo00@gmail.com',
      github: 'Abongile21',
      linkedin: 'Abongile Nyakatya'
    },
    profile: 'I build web and cross-platform applications from responsive Angular interfaces to REST APIs and cloud-connected services. My toolkit includes TypeScript, JavaScript, Node.js, C#/.NET, and .NET MAUI, with MongoDB and MySQL for data. I care about clear application boundaries, maintainable code, and reliable integrations that make features easier to extend and support.',
    techSkills: [
      'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
      'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg',
      'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg',
      'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
      'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg',
      'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg',
      'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg',
      'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',
      'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg',
      'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg',
      'https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg',
      'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azure/azure-original.svg',
      'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg',
      'https://upload.wikimedia.org/wikipedia/commons/d/d5/Tailwind_CSS_Logo.svg',
      'https://upload.wikimedia.org/wikipedia/commons/d/d0/Blazor.png',
      'https://upload.wikimedia.org/wikipedia/commons/7/7d/Microsoft_.NET_logo.svg',
      'https://upload.wikimedia.org/wikipedia/commons/b/bd/Logo_C_sharp.svg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
      'https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original'

      
    ],
    experience: [
      {
        title: 'Software Engineering Intern',
        company: 'University of the Western Cape',
        period: 'December 2025 - December 2026',
        location: 'City of Cape Town, Western Cape, South Africa',
        workArrangement: 'Hybrid',
        status: 'Current',
        responsibilities: []
      }
    ],
    education: [
      {
        school: 'University of the Western Cape',
        degree: 'Certificate in Software Development',
        period: 'March 2025 - January 2026',
        status: 'Completed',
        details: [
          'Studied Microsoft Azure fundamentals for cloud-hosted applications.',
          'Learned .NET MAUI for building cross-platform applications.',
          'Learned ASP.NET Core for building web applications and APIs.'
        ]
      },
      {
        school: 'UCT GSB Solution Space',
        degree: 'Fullstack Development Program',
        period: 'March 2024 - November 2024',
        details: [
          'Built websites and web apps for portfolio enhancement.',
          'Learned web development through the MEAN Stack.'
        ]
      },
      {
        school: 'University of Cape Town',
        degree: 'BSc Computer Science',
        period: '2019 - 2023',
        status: 'Incomplete'
      },
      {
        school: 'SOPHUMELELA SEC',
        degree: 'SECONDARY SCHOOL',
        period: '2014 - 2018'
      },
    ],
    projects: [
     
      {
        image: '../../assets/zamikhaya.jpg',
        title: 'ZamiKhaya',
        github: 'https://github.com/SivuyileMtwetwe/ZamikhayaClient',
        description: 'ZamiKhaya is a property listing app built with Angular and has a RESTful API.',
        link: 'https://zamikhaya.vercel.app/',
        technologies: ['MongoDB', 'ExpressJS', 'Angular', 'Tailwind', 'NodeJS','AWS-S3']
      },
            {
        image: '../../assets/roker-eats.png',
        title: 'Roker Eats',
        github: 'https://github.com/Abongile21/roker-eats',
        description: 'Roker Eats is a restaurant landing page that showcases food items.',
        link: 'https://roker-eats.vercel.app/roker-eats.html',
        technologies: ['HTML', 'JavaScript', 'CSS', 'Tailwind']
      },
      {
        image: '../../assets/Gush.png',
        title: 'GushLife Rides',
        github: 'https://github.com/Abongile21/GushLife',
        description: 'GushLifeRides a catalog of BMW 325i vehicles that available for hire.',
        link: 'https://gush-life.vercel.app/',
        technologies: ['HTML', 'JavaScript', 'CSS', 'Tailwind','Formspree']
      },

    ]
  };

  getResumeData() {
    return this.resumeData;
  }
}
