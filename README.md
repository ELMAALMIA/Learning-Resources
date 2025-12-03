# Learning Resources App

<div align="center">

![Svelte](https://img.shields.io/badge/SvelteKit-FF3E00?style=for-the-badge&logo=svelte&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![License](https://img.shields.io/badge/license-MIT-blue.svg?style=for-the-badge)

A  modern web application for curating and discovering learning resources. Built with SvelteKit and Tailwind CSS.

**[Live Demo](https://elmaalmia.github.io/Learning-Resources/)** • [Features](#-features) • [Installation](#-installation) • [Contributing](#-contributing) • [License](#-license)

</div>

---

##  Features

###  Advanced Search & Filtering
- **Real-time search** with autocomplete suggestions
- **Voice search** support (Web Speech API)
- **Smart auto-correct** for common typos
- **Category filtering** with helpful modal interface
- **Keyboard navigation** (Arrow keys, Enter, Escape)
- **Search suggestions** with highlighted matches

###  Modern UI/UX
- **Responsive design** - Works seamlessly on mobile, tablet, and desktop
- **Dark & Light mode** - Toggle between themes with persistent preference
- **Beautiful gradients** and smooth animations
- **Accessible** - Full keyboard navigation and screen reader support
- **Interactive feedback** - Hover effects, transitions, and visual cues
- **Clean, minimal design** - Focused on content and usability

###  Component Architecture
- **Reusable components** - Modular and maintainable codebase
- **TypeScript** - Full type safety
- **Tailwind CSS** - Utility-first styling
- **Lucide Icons** - Beautiful, consistent iconography

### Performance
- **Fast loading** - Optimized builds with Vite
- **Static site generation** - Ready for GitHub Pages
- **SEO friendly** - Proper meta tags and semantic HTML



##  Tech Stack

- **Framework:** [SvelteKit](https://kit.svelte.dev/) - The fastest way to build Svelte apps
- **Styling:** [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- **Icons:** [Lucide Svelte](https://lucide.dev/) - Beautiful & consistent icon toolkit
- **Language:** [TypeScript](https://www.typescriptlang.org/) - Typed JavaScript
- **Build Tool:** [Vite](https://vitejs.dev/) - Next generation frontend tooling
- **Deployment:** [GitHub Pages](https://elmaalmia.github.io/Learning-Resources/) with GitHub Actions

##  Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v18 or higher recommended)
- **npm** (v9 or higher) or **yarn** or **pnpm**

##  Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/ELMAALMIA/Learning-Resources.git
   
   ```

2. **Install dependencies**
   ```bash
   npm install --legacy-peer-deps
   ```
   
   > **Note:** The `--legacy-peer-deps` flag is required to handle peer dependency conflicts between Svelte 4 and related packages.

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` (or the port shown in your terminal)

##  Usage

### Development

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Type checking
npm run check
```

### Adding Resources

Edit `src/lib/resources.json` to add or modify learning resources:

```json
{
  "categories": [
    {
      "name": "Category Name",
      "resources": [
        {
          "title": "Resource Title",
          "url": "https://example.com",
          "type": "youtube|course|tutorial|tool|roadmap",
          "author": "Optional Author Name"
        }
      ]
    }
  ]
}
```

### Customization

- **Colors & Theme:** Edit `tailwind.config.js` and component styles
- **Base Path:** Update `vite.config.ts` and `svelte.config.js` for custom deployment paths
- **Categories:** Modify category descriptions in `CategoryFilterModal.svelte`

##  Project Structure

```
resoources-app/
├── src/
│   ├── lib/
│   │   ├── components/          # Reusable Svelte components
│   │   │   ├── CategoryFilterModal.svelte
│   │   │   ├── CategorySection.svelte
│   │   │   ├── PageFooter.svelte
│   │   │   ├── PageHeader.svelte
│   │   │   ├── ResourceCard.svelte
│   │   │   └── SearchBar.svelte
│   │   └── resources.json       # Learning resources data
│   ├── routes/
│   │   ├── +layout.svelte       # Root layout
│   │   ├── +page.svelte         # Home page
│   │   └── +page.ts             # Page data loader
│   ├── app.css                  # Global styles
│   └── app.html                 # HTML template
├── static/                      # Static assets
├── .github/
│   └── workflows/
│       └── deploy.yml           # GitHub Actions deployment
├── package.json
├── svelte.config.js
├── tailwind.config.js
└── vite.config.ts
```

## Contributing

Contributions are welcome! This project follows the [Contributor Covenant Code of Conduct](https://www.contributor-covenant.org/).

### How to Contribute

1. **Fork the repository**
2. **Create a feature branch** (`git checkout -b feature/amazing-feature`)
3. **Make your changes**
4. **Commit your changes** (`git commit -m 'Add some amazing feature'`)
5. **Push to the branch** (`git push origin feature/amazing-feature`)
6. **Open a Pull Request**

### Contribution Guidelines

- Follow the existing code style
- Add comments for complex logic
- Update documentation as needed
- Test your changes thoroughly
- Ensure TypeScript types are correct

### Ideas for Contributions

-  Bug fixes
-  New features
-  Documentation improvements
-  UI/UX enhancements
-  Performance optimizations
-  Accessibility improvements
-  Translations
-  Additional learning resources


##  License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

##  Author

**Your Name**

- GitHub: [@ELMAALMIA](https://github.com/ELMAALMIA)
- Email: elmaalmiayoub@gmailcom
##  Acknowledgments

- [SvelteKit](https://kit.svelte.dev/) - Amazing framework
- [Tailwind CSS](https://tailwindcss.com/) - Beautiful utility classes
- [Lucide](https://lucide.dev/) - Beautiful icons
- All contributors and the open-source community


---

<div align="center">

**⭐ Star this repo if you find it helpful!**

Curated for developers by developers.

</div>
