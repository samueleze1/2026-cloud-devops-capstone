# Deployment and Operations

Path: GitHub Actions validate, publish to GHCR, deploy to Render, verify /version and /health.

## Monitoring
Done: reviewed Render runtime logs.
Proposed (not set up): a free external uptime check on /health that emails me if it fails. I would then check Render's logs and metrics.

## Security checks
- No .env, key or secret files tracked.
- History search found only the GITHUB_TOKEN reference, not a real secret.
- npm audit: 0 vulnerabilities.
- Deploy hook kept in GitHub Actions secrets.
- Container runs as a non-root user.

## Cost management
- Use Render's Free instance, which avoids compute charges but sleeps when idle.
- Delete unused services so they do not use up free allowances.
- Remove old test images when safe, keeping the live one for rollback.

## Cleanup record
- Removed the local test container (capstone).
- Kept the live Render service and GHCR image for assessment.
- Deleted the first Render service, which built from the repository.
