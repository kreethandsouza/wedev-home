# Contributing to wedev

wedev is a developer community. Everything on the site is plain static files
served from a Homedroid phone, so contributions are small data changes plus
your built project.

## 1. Add yourself

Add an entry to `data/developers.ts`:

```ts
{
  id: 'your-handle',          // short, lowercase, no spaces
  name: 'your-handle',        // what shows in the "Developer" tag
  github: 'https://github.com/your-handle',
  bio: 'One line about what you build.',
  skills: ['Python', 'React'],
}
```

## 2. Add your work

- **Project:** add an object to `data/projects.ts` with `developer: 'your-handle'`.
- **Tool:** add an object to `data/tools.ts`.
- **Blog post:** add an object to `data/blog.ts`.

Every entry needs the `developer` field; it renders as the "Developer" tag
and powers the developer filter.

## 3. Build your project for its own path

Each project is served from its own folder, e.g. `/my-project/`. Build with
that as the base path (Vite: `base: '/my-project/'`, Next.js static export:
`basePath: '/my-project'`), and keep it **static** (HTML/CSS/JS only).

## 4. Open a pull request

Include your project's built folder or a link to its repository. A maintainer
reviews it and deploys with `./deploy.sh`. You do not get access to the phone.

## Rules of the road

- No secrets or personal data in the repo.
- Static projects only for now.
- Be kind; maintainers may remove anything harmful or unmaintained.
