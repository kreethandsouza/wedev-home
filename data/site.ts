// Site-wide settings. Edit links here and they update everywhere.

export const site = {
  name: 'wedev',
  domain: 'https://wedev.dpdns.org',
  tagline: 'A developer community building and hosting things together.',
  description:
    'wedev is a developer community: projects, tools and notes from developers, self-hosted on our own phones.',
  availability: 'Open to new contributors',
  email: 'kreethandsouza123@gmail.com',
  github: 'https://github.com/kreethandsouza',
  // Optional; leave empty to hide LinkedIn links everywhere.
  linkedin: '',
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
