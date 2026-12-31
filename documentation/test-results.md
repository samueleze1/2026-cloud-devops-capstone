# Test Results

Live URL: https://two026-cloud-devops-capstone-latest.onrender.com

| Test | Expected | Actual | Pass |
|---|---|---|---|
| Open service URL | Loads over HTTPS | 200, home page shown | Yes |
| Main route `/` | Greeting text | "Hello from my DevOps capstone - version 2" | Yes |
| `/health` | 200 from health route | 200, {"status":"ok"} | Yes |
| `/version` | Latest commit ID at time of test | 92b87cbee3372b878179d26b1e24968da87778e6 | Yes |
| Second change | Visible after auto deploy | "version 2" shown | Yes |
| Runtime logs | No unresolved errors | Starts on port 10000, no errors in the lines checked | Yes |
