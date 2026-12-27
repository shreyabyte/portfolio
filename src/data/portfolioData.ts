import type { AchievementItem } from '../types';

export const hero = {
  descriptor: 'Developer & Open Source Contributor',
  degree: 'B.Tech IT',
  introduction: "I'm an Information Technology undergraduate at IGDTUW, interested in software engineering, backend systems and open source. I enjoy building practical software and understanding how things work beneath the surface.",
};

export const contact = {
  heading: "Let's build something.",
  message: 'Open to software engineering opportunities, open-source collaboration and interesting conversations.',
};

export const personalDetails = {
  name: 'Shreya Gupta',
  cgpa: '9.19/10',
  academicYear: '2nd Year',
  leetcode: 'https://leetcode.com/u/shreyabyte/',
  email: 'shreya.gupta2326@gmail.com',
  github: 'https://github.com/shreyabyte',
  linkedin: 'https://www.linkedin.com/in/shreya-gupta--',
};

export const achievementsData: AchievementItem[] = [
  {
    title: 'Hacktoberfest HackDays',
    result: 'Runner-up',
    detail: '₹40K Prize · Safera Cloud',
    featured: true,
  },
  {
    title: 'AWS Summer Builder Cohort 2026',
    result: 'Top Performer',
  },
  {
    title: 'HackArena',
    result: '2nd Position · Ignite Room',
  },
  {
    title: 'Harvard CS50',
    result: 'Course Completion Certificates',
    earnedCertificates: [{ name: 'CS50P' }, { name: 'CS50 SQL' }],
  },
  {
    title: 'Google Cloud Study Jams',
    result: '19 Skill Badges Earned',
  },
];
