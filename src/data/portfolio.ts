// Central content source for the portfolio. Keeping data separate from
// presentation keeps section components clean and easy to maintain.

export interface NavItem {
  label: string;
  href: string;
}
export interface Skill {
  name: string;
  level: 'Comfortable' | 'Learning' | 'Familiar';
}
export interface EducationEntry {
  year: string;
  title: string;
  description: string;
}
export const PROFILE = {
  name: 'Fathima Sana Faizal',
  title: 'Web Developer',
  about: "I'm an aspiring Web Developer from Sri Lanka who enjoys creating clean, responsive, and user-friendly websites. I'm continuously learning modern web technologies and improving my skills by building real-world projects.",
  careerObjective: 'To begin my career as a Web Developer, contribute to innovative web projects, and continuously expand my knowledge of modern web technologies.',
  location: 'Sri Lanka',
  email: 'fathimasafaizal15@gmail.com',
  github: 'https://github.com/sana200515',
  whatsapp: '+94 77 940 7359',
  whatsappLink: 'https://wa.me/94779407359'
};
export const NAV_ITEMS: NavItem[] = [{
  label: 'Home',
  href: '#home'
}, {
  label: 'About',
  href: '#about'
}, {
  label: 'Skills',
  href: '#skills'
}, {
  label: 'Education',
  href: '#education'
}, {
  label: 'Contact',
  href: '#contact'
}];
export const SKILLS: Skill[] = [{
  name: 'HTML',
  level: 'Comfortable'
}, {
  name: 'CSS',
  level: 'Comfortable'
}, {
  name: 'JavaScript',
  level: 'Comfortable'
}, {
  name: 'Responsive Web Design',
  level: 'Comfortable'
}, {
  name: 'Git',
  level: 'Familiar'
}, {
  name: 'GitHub',
  level: 'Familiar'
}, {
  name: 'Visual Studio Code',
  level: 'Comfortable'
}, {
  name: 'Basic React',
  level: 'Learning'
}, {
  name: 'Basic TypeScript',
  level: 'Learning'
}];
export const EDUCATION: EducationEntry[] = [{
  year: '2021',
  title: 'G.C.E. Ordinary Level',
  description: '9A Passes'
}, {
  year: '2024',
  title: "G.C.E. Advanced Level",
  description: "Biological Science"
}, {
  year: '2024',
  title: 'GIT Examination',
  description: 'Grade B'
}, {
  year: 'Present',
  title: 'Learning Web Development',
  description: 'Currently learning modern web technologies and waiting for university placement.'
}];