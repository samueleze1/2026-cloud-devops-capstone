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
