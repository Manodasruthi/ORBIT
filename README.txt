ORBIT — LOCAL PROTOTYPE
Pixel Programmers

QUICK START — WINDOWS
1. Right-click ORBIT_Local_Prototype.zip and choose Extract All.
2. Open the extracted ORBIT-Local folder.
3. Double-click START_ORBIT.bat, or open index.html in Chrome or Edge.

No Python, Node.js, pip, npm, API keys, or internet connection is required.
Extract the entire ZIP first. Keep app.js beside index.html.

MAC OR LINUX
Extract the ZIP and open index.html in a modern browser.

DEMO WALKTHROUGH
Use the guided demo to follow detection, diagnosis, recovery planning,
validation, approval, and simulated execution.
You can also select a battery/power, thermal, or communications fault.
Compare recovery options. An unsafe option must fail validation.
Validate a safe option, approve it, and execute the simulated procedure.
Review the before/after values and export the text runbook.
Use Reset to start again. Refreshing the page also resets the session.
Download any runbook you want to retain before refreshing or closing.

WHAT THIS IS
An offline, browser-based demonstration with simulated telemetry,
deterministic agent behavior, a simplified forecast, approval gates,
and downloadable runbooks. It does not connect to satellites, call an
AI service, or implement the proposed production ML/RAG architecture.
Approvals are UI workflow demonstrations, not authenticated security controls.

FILES
index.html        Dashboard layout and styles
app.js            Simulation and workflow logic
START_ORBIT.bat   Windows launcher
check.cjs         Optional developer checks (requires Node.js)
README.txt        This guide

TROUBLESHOOTING
Blank or unresponsive page: fully extract the ZIP, confirm app.js is next
to index.html, and reopen index.html in Chrome or Edge.
If the BAT launcher is blocked by your computer policy, open index.html
directly. Do not disable security software.
Runbook download: check your browser download settings and Downloads folder.

OPTIONAL DEVELOPER CHECK
With Node.js already installed, open a terminal in this folder and run:
node check.cjs
No npm install is needed. These are logic checks, not browser UI tests.
