# Troubleshooting

## 1. CI build failed: Dockerfile missing
- Symptom: the workflow failed at "Container builds".
- Checks: read the failed step, then ran git status.
- Evidence: "open Dockerfile: no such file or directory"; Dockerfile was untracked.
- Likely cause: the file was never committed.
- Fix: git add, commit and push.
- Confirmed: the next run passed.

## 2. CI test step hung
- Symptom: npm test ran for over 6 minutes.
- Checks: opened the step log, then cancelled the run.
- Evidence: the test failed, but the job did not finish.
- Likely cause: the test server was not closed when the check failed.
- Fix: closed the server with t.after().
- Confirmed: the failing run ended in 8 seconds, and the corrected test passed.

## 3. Live /version showed "local"
- Symptom: /version returned "local" instead of the commit ID.
- Checks: looked at the service source in Render.
- Evidence: it was built from the GitHub repository, not the GHCR image.
- Likely cause: APP_VERSION was never passed in.
- Fix: recreated the service using Existing Image.
- Confirmed: /version returned the commit ID.
