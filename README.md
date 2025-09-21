# Aaisha Fresh Eggs - Business Website

A modern, responsive business website for Aaisha Fresh Eggs farm, showcasing premium egg production with 10,000 fresh eggs daily.

## Features

- **Modern Design**: Clean, professional layout with fresh colors (yellow, green, white)
- **Responsive**: Optimized for mobile, tablet, and desktop viewing
- **Complete Business Sections**:
  - Hero section with compelling branding
  - Why Choose Us benefits
  - Customer reviews and testimonials
  - Nutritional benefits information
  - Comparison with ordinary eggs
  - About the farm story
  - FAQ section
  - Call-to-action sections
  - Contact information

## Tech Stack

- **React 18** with TypeScript
- **Vite** for fast development and building
- **Tailwind CSS** for styling
- **Lucide React** for icons
- **ESLint** for code quality

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. Extract the project files
2. Navigate to the project directory:
   ```bash
   cd aaisha-fresh-eggs-website
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

### Development

Start the development server:
```bash
npm run dev
```

The site will be available at `http://localhost:5173`

### Building for Production

Create a production build:
```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

Preview the production build locally:
```bash
npm run preview
```

## Project Structure

```
src/
├── components/          # React components
│   ├── Header.tsx      # Navigation header
│   ├── Hero.tsx        # Hero section
│   ├── WhyChooseUs.tsx # Benefits section
│   ├── Reviews.tsx     # Customer reviews
│   ├── NutritionalBenefits.tsx # Health benefits
│   ├── Comparison.tsx  # Comparison chart
│   ├── About.tsx       # Farm story
│   ├── FAQ.tsx         # Frequently asked questions
│   ├── CTA.tsx         # Call-to-action sections
│   └── Footer.tsx      # Site footer
├── App.tsx             # Main app component
├── main.tsx           # App entry point
└── index.css          # Global styles
```

## Customization

### Colors
The website uses a fresh color palette defined in Tailwind CSS:
- Primary: Green shades (#10B981, #059669)
- Accent: Yellow shades (#FCD34D, #F59E0B)
- Background: White and light grays

### Content
Update the content in each component file to match your specific business needs:
- Contact information in `Header.tsx` and `Footer.tsx`
- Business details in `About.tsx`
- Product information throughout various components

### Images
Replace the Pexels stock images with your own farm and product photos by updating the `src` attributes in the component files.

## Deployment

The project can be deployed to any static hosting service:

- **Netlify**: Connect your Git repository or drag & drop the `dist` folder
- **Vercel**: Import your Git repository
- **GitHub Pages**: Use the built files from `dist` directory
- **Any web server**: Upload the contents of `dist` directory

## Support

For questions or support, please contact the development team.

## License

This project is proprietary software for Aaisha Fresh Eggs business use.