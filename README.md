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
| Planned hosting | Render |

## Project documents
- [Technical report](documentation/technical-report.md)
- [Architecture diagram](documentation/cloud-devops-architecture.png)
- [Test results](documentation/test-results.md)
- [Troubleshooting](documentation/troubleshooting.md)
- [Deployment, security and cost](documentation/deployment.md)

Live app: https://two026-cloud-devops-capstone-latest.onrender.com
