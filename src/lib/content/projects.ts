import { ProjectsSectionType } from '@/lib/types/sections';
import { getId } from '@/lib/utils/helper';

const projectsSection: ProjectsSectionType = {
  title: 'Projects',

  projects: [
    {
      id: getId(),
      name: 'Campus Connect',
      url: 'https://github.com/vinitgiri/campus-connect',
      repo: 'https://github.com/vinitgiri/campus-connect',
      img: '/campus-connect.png',
      year: 2026,
      tags: ['Next.js', 'TypeScript', 'Firebase', 'Tailwind CSS'],
    },
   
    
    {
      id: getId(),
      name: '3D Periodic Table',
      url: 'https://github.com/vinitgiri/3DPeriodictable',
      repo: 'https://github.com/vinitgiri/3DPeriodictable',
      img: '/periodic-table.png',
      year: 2024,
      tags: ['JavaScript', 'HTML', 'CSS', '3D'],
    },
    {
      id: getId(),
      name: 'GNIOT Website',
      url: 'https://github.com/vinitgiri/GNIOT-website',
      repo: 'https://github.com/vinitgiri/GNIOT-website',
      img: '/campus-website.png',
      year: 2024,
      tags: ['HTML', 'CSS', 'JavaScript'],
    },
    
    
  ],
};

export default projectsSection;
