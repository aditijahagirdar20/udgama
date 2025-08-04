# Udhgaam - AI + FinTech Hackathon Website

A modern, responsive React website for the Udhgaam AI + FinTech Hackathon with a beautiful dark theme and cutting-edge UI design.

## 🚀 Features

- **Modern Dark Theme**: AI + FinTech inspired design with glass morphism effects
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Smooth Animations**: Framer Motion animations for enhanced user experience
- **Interactive Components**: Hover effects, transitions, and micro-interactions
- **Complete Pages**: All requested pages with detailed content
- **Search & Filter**: Advanced search and filtering capabilities
- **Timeline**: Interactive event timeline with status indicators

## 📁 File Structure

```
udhgaam-hackathon/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Navbar.js
│   │   └── Navbar.css
│   ├── pages/
│   │   ├── Home.js
│   │   ├── Home.css
│   │   ├── Registration.js
│   │   ├── Registration.css
│   │   ├── ProblemStatement.js
│   │   ├── ProblemStatement.css
│   │   ├── Rules.js
│   │   ├── Rules.css
│   │   ├── About.js
│   │   ├── About.css
│   │   ├── Announcements.js
│   │   └── Announcements.css
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn package manager

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Start Development Server
```bash
npm start
```

The application will open in your browser at `http://localhost:3000`

### Step 3: Build for Production
```bash
npm run build
```

## 📱 Pages Overview

### 1. Home Page (`/`)
- Hero section with animated elements
- About the hackathon
- Features and benefits
- Prize pool display
- Call-to-action sections

### 2. Registration Page (`/registration`)
- Event timeline with status indicators
- Registration details and requirements
- Direct link to Unstop platform
- Important notes and guidelines

### 3. Problem Statement Page (`/problem-statement`)
- 6 curated AI + FinTech problem statements
- Detailed requirements and tech stack
- Submission guidelines
- Innovation criteria

### 4. Rules Page (`/rules`)
- General rules and guidelines
- Technical requirements
- Prohibited actions
- Judging criteria
- Code of conduct

### 5. About Page (`/about`)
- HOD and Faculty Incharge information
- Core team members
- Organizing teams (Tech, Event, Publicity, Editorial)
- Contact information

### 6. Announcements Page (`/announcements`)
- Latest announcements
- Shortlisted teams table (top 30)
- Search and filter functionality
- Results summary

## 🎨 Design Features

### Color Scheme
- **Primary**: `#00d4ff` (Cyan)
- **Secondary**: `#00ff88` (Green)
- **Accent**: `#ffd700` (Gold)
- **Background**: Dark gradient with glass morphism

### Typography
- **Font**: Inter (Google Fonts)
- **Weights**: 300, 400, 500, 600, 700, 800

### Animations
- Framer Motion for smooth page transitions
- Hover effects on cards and buttons
- Floating elements in hero section
- Timeline animations

## 🔧 Customization

### Updating Content
1. **Team Information**: Edit `src/pages/About.js` for team details
2. **Problem Statements**: Modify `src/pages/ProblemStatement.js`
3. **Timeline**: Update `src/pages/Registration.js` for event dates
4. **Announcements**: Edit `src/pages/Announcements.js` for latest updates

### Styling
- Global styles in `src/index.css`
- Component-specific styles in respective `.css` files
- Responsive breakpoints: 768px (tablet), 480px (mobile)

### Adding New Pages
1. Create new component in `src/pages/`
2. Add route in `src/App.js`
3. Create corresponding CSS file
4. Add navigation link in `src/components/Navbar.js`

## 📦 Dependencies

```json
{
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "react-router-dom": "^6.3.0",
  "framer-motion": "^10.16.4",
  "lucide-react": "^0.292.0"
}
```

## 🚀 Deployment

### Netlify
1. Connect your GitHub repository
2. Build command: `npm run build`
3. Publish directory: `build`

### Vercel
1. Import your GitHub repository
2. Framework preset: Create React App
3. Build command: `npm run build`

### GitHub Pages
1. Add `homepage` field to `package.json`
2. Install `gh-pages`: `npm install --save-dev gh-pages`
3. Add deploy scripts to `package.json`
4. Run `npm run deploy`

## 🔍 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📞 Support

For any issues or questions:
- Email: udhgaam@college.edu
- Discord: Join our Discord server
- Phone: +91 98765 43210

## 📄 License

This project is created for the Udhgaam AI + FinTech Hackathon.

---

**Built with ❤️ for the Udhgaam Hackathon Team** 