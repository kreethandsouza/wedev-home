// Site-wide settings. Edit links here and they update everywhere.

export const site = {
  name: 'Kreethan',
  domain: 'https://wedev.dpdns.org',
  tagline: 'Building things. Exploring ideas.',
  description:
    'Personal space of Kreethan — a software developer building intelligent applications, developer tools and experiments.',
  availability: 'Available for interesting projects',
  email: 'kreethandsouza123@gmail.com',
  github: 'https://github.com/kreethandsouza',
  linkedin: 'https://www.linkedin.com/in/kreethandsouza',
  // Optional: a Formspree-style endpoint (https://formspree.io). When set,
  // the contact form POSTs there; otherwise it opens the visitor's mail app.
  formEndpoint: process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? '',
}

export const navLinks = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Tools', href: '#tools', id: 'tools' },
  { label: 'Blog', href: '#blog', id: 'blog' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Contact', href: '#contact', id: 'contact' },
] as const
