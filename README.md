# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
TaskFlow

TaskFlow is a React-based Task Management application that helps users organize and manage their daily tasks.

Technologies Used

* React.js
* JavaScript
* CSS
* Vite

CI/CD Pipeline

The project uses GitHub Actions to automate the development and deployment process.

The pipeline consists of three main jobs:

1. Test: Runs automated test cases to check the application.
2. Build: Builds the application and generates the production files.
3. Deploy: Deploys the generated files to GitHub Pages.

Running the Project Locally

1. Clone the repository.
2. Install dependencies:

npm install

3. Start the development server:

npm run devv

4. Run tests:

npm test

Live Website

https://reyam292005.github.io/taskflow/

Deployment

The GitHub Actions workflow runs automatically when changes are pushed to the main branch. It tests, builds, and deploys the application.
