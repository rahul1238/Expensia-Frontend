# Expensia Frontend

A modern financial management application built with React, TypeScript, and Vite.

## Features

- 💰 Expense tracking and management
- 📊 Financial analytics and reporting  
- 🌐 Multi-language support (12 languages)
- 🎨 Light/Dark theme switching
- 🔒 Secure Google OAuth authentication
- � Gmail transaction import
- 🤖 AI-powered transaction categorization
- 📱 Responsive design

## Tech Stack

- **Frontend**: React 19, TypeScript, Vite
- **Styling**: Tailwind CSS
- **State Management**: Redux Toolkit
- **Routing**: React Router
- **UI Components**: Headless UI, Heroicons
- **Charts**: Chart.js, React Chart.js 2
- **Internationalization**: React i18next

## Internationalization

The application supports 12 languages:
- English, Hindi, Spanish, French, German, Italian
- Portuguese, Chinese, Japanese, Korean, Arabic, Russian

Language switching is available in the user interface, with automatic detection of browser locale as default.

## Prerequisites

- Node.js 20+
- npm

## Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/rahul1238/Expensia-Frontend.git
   cd Expensia-Frontend
   ```

2. Install dependencies:
   ```bash
   npm ci
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env
   ```
   
   Set `VITE_API_URL` to the backend API base URL (for local development,
   `http://localhost:8080/api`) and set `VITE_GOOGLE_CLIENT_ID` if using Google
   sign-in. Keep `.env` out of Git; it is ignored.

4. Start the development server:
   ```bash
   npm run dev
   ```

The application will be available at `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build optimized production bundle
- `npm run lint` - Run ESLint code analysis
- `npm run preview` - Preview production build locally

## Deployment

### Firebase Hosting

The application is configured for deployment on Firebase Hosting with custom domain support.

1. Build the application:
   ```bash
   npm run build
   ```

2. Deploy to Firebase:
   ```bash
   firebase deploy
   ```

## Restoring on a new device

Clone this repository and the separate
[Expensia Backend](https://github.com/rahul1238/Expensia-Backend) repository.
Follow the backend README to configure MongoDB and backend credentials, then
run `npm ci` and `npm run dev` here. Dependencies and build output are generated
locally and are not stored in GitHub.

The `main` branch contains the app. The `backup/local-2026-12-30` branch stores
the local demo component work that was present when this repository was archived.

## Environment Variables

- `VITE_API_URL` - Backend API base URL, including `/api`
- `VITE_GOOGLE_CLIENT_ID` - Google OAuth client ID

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## License

This project is licensed under the MIT License.
