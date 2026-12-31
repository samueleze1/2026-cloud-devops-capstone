# 2026 Cloud & DevOps Capstone

A small Node.js/Express web app, built to practise a delivery pipeline.

## Run locally
    npm ci
    npm test
    npm start

## Configuration
| Item | Value |
|---|---|
| Runtime | Node.js |
| Port | `PORT` environment variable, default 3000 |
| Version | `APP_VERSION` environment variable, default `local` |
| Success check | `GET /health` returns 200 |
| Hosting | Render |

## Project documents
- [Technical report](documentation/technical-report.md)
- [Architecture diagram](documentation/cloud-devops-architecture.png)
- [Test results](documentation/test-results.md)
- [Troubleshooting](documentation/troubleshooting.md)
- [Deployment, security and cost](documentation/deployment.md)

Live app: https://two026-cloud-devops-capstone-latest.onrender.com

## Git workflow

Clone the repository:

    git clone https://github.com/samueleze1/2026-cloud-devops-capstone.git

Save and upload changes to `main`:

    git add .
    git status
    git commit -m "Describe the change"
    git push

Test a change on a separate branch, then open a pull request:

    git checkout -b break-test
    git commit -am "Break test on purpose"
    git push -u origin break-test

After merging the pull request, update the local copy:

    git checkout main
    git pull

A push to `main` runs validate, publish and deploy. A pull request runs validate only.

## How deployment is verified

Each image is built with its commit ID as `APP_VERSION`. After triggering Render, the pipeline checks `/version` until it returns that ID, then checks `/health`. This confirms the new version is live, not just that an app is running.
