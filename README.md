# Muhammad Naveed — Full Stack Developer

Responsive Next.js portfolio website connecting the demonstration applications and coding exercises available under the may786 GitHub account. All project summaries distinguish portfolio prototypes from production systems.

## Run locally
Node.js 20+:
```sh
npm install
npm run dev
npm run build
```
Visit http://localhost:3000. The project catalog is defined in app/page.js and styled in app/style.css. No credentials, external images or private data are included.

These projects are AI-assisted original portfolio starters. Review, run, understand and extend them before presenting them as examples of your own independent work. No deployment is configured.

## Continuous integration

[![CI](https://github.com/may786/fullstack-developer-portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/may786/fullstack-developer-portfolio/actions/workflows/ci.yml)

The GitHub Actions workflow is configured for pushes, pull requests and manual runs. To reproduce the automated verification locally after satisfying the setup prerequisites:

```sh
npm install && npm run build
```

A configured workflow is not evidence that a run succeeded; check the Actions tab for the latest result. This repository is a portfolio demonstration, not a production deployment.
