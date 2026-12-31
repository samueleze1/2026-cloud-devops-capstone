# Technical Report: 2026 Cloud & DevOps Challenge

Acknowledgement: I followed the SKILL.SCH practical guide,[C for guidance, code, the diagram and drafting. I ran and verified the deployment myself.

## 1. Project overview
A small Node.js/Express web app that needs a repeatable way to be tested, packaged and delivered to users. It has `/`, `/health` and `/version` routes.

## 2. Run locally
Requires Node.js 24 and Git. Run `npm ci`, `npm test`, then `npm start`. Port: `PORT` (default 3000). Version: `APP_VERSION` (default `local`).

## 3. Architecture
See `cloud-devops-architecture.png`. GitHub Actions validates the code, publishes a Docker image to GHCR, and tells Render to deploy it.

## 4. Tools and why
- Git and GitHub: version control.
- Docker: the app runs the same way everywhere.
- GitHub Actions: automated checks and deployment.
- GHCR: stores images beside the code.
- Render: free hosting for a container image.

## 5. Git workflow
Repository: https://github.com/samueleze1/2026-cloud-devops-capstone
Work went to `main`; a `break-test` branch and pull request showed a failing check.

## 6. Validation and container
The Dockerfile uses `node:24-alpine`, installs locked dependencies first, runs as a non-root user and listens on port 3000. Locally, the container returned 200 on `/health` through port 8080.

## 7. Continuous integration
Runs on pull requests and pushes to `main`: `npm ci`, `npm test`, Docker build. Any failure stops the pipeline.

## 8. Continuous deployment
Pushes to `main` publish SHA and `latest` tags, call the Render deploy hook (kept in GitHub Secrets), then verify `/version` and `/health`.
Live: https://two026-cloud-devops-capstone-latest.onrender.com

## 9. Verification
See `test-results.md`.

## 10. Monitoring and troubleshooting
I reviewed Render logs; an uptime check is proposed, not set up. See `deployment.md` and `troubleshooting.md`. The free instance sleeps when idle.

## 11. Security, cost and cleanup
See `deployment.md`.

## 12. Challenges and lessons
The diagram was hard to open and export. A CI test hung because the test server was not closed after a failure; closing it with `t.after()` fixed it.

## Reflection
1. Five skills: building Docker images, running containers, writing CI/CD workflows, deploying to Render, and troubleshooting.
2. Most challenging: the architecture diagram, and fixing the pipeline after I deliberately broke it.
3. Better understood: starting the Docker engine, building and running images, how GitHub Actions works, and fixing things that break.
4. Still difficult: mostly diagrams.
5. Confidence: 10/10. I built, tested and deployed the app with guidance; the pipeline runs and test results are my evidence.
6. Goals for 2027: learn Terraform and get better at Git and GitHub Actions.
7. Next project: deploy a containerised app to Azure Container Apps with Terraform.
