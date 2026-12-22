![ORBIT · Satellite recovery simulator by Pixel Programmers](docs/orbit.svg)

**AURORA-01 has 38% battery left.** Its payload is drawing 42 W more than scheduled. Would you pause the payload or restart the entire power bus?

ORBIT lets you test both decisions in a browser. Inspect simulated telemetry, see why a proposed fix fails, then approve a recovery and export the incident report.

[Launch locally](#launch-locally) · [First incident](#first-incident) · [Scenario cards](#scenario-cards) · [Developer checks](#developer-checks)

## Launch locally

1. Select **Code → Download ZIP** on GitHub and extract the entire archive. If you already have the ZIP, start with extraction.
2. Open **index.html** in Chrome or Edge on Windows, macOS or Linux. Windows users can also double-click **START_ORBIT.bat**.
3. Look for **AURORA-01 telemetry** on the mission dashboard. Keep `app.js` beside `index.html` if you move the files.

The demo runs offline. You need no package manager, server, account or API key.

![Mission dashboard showing satellite telemetry and the recovery workflow](docs/dashboard.png)

## First incident

1. **Trigger the fault.** Choose the battery scenario and click **Start this scenario**. Check the payload draw against the normal solar input.
2. **Try the risky option.** Select the full power-bus restart and click **Test this fix**. Validation blocks it because restarting the bus would interrupt essential flight electronics.
3. **Recover.** Choose **Pause nonessential payload** and test again. Click **I approve this fix**, then **Apply simulated fix**. Changing the candidate clears the previous test and approval.
4. **Save the evidence.** Compare the before and after readings, open **Incident report**, then select **Export runbook**. Save the text file before resetting, refreshing or closing the tab.

## Scenario cards

| Fault | Starting reading | Recovery action | Target |
| --- | ---: | --- | ---: |
| Battery drain | 38% | Pause the nonessential payload | Above 40% |
| Payload overheating | 76 °C | Suspend the payload for cooldown | Below 70 °C |
| Degraded link | 2 dB | Switch to the backup radio profile | Above 6 dB |

> **Simulation limits** — The six workflow roles follow scripted rules and a simplified forecast. All readings are synthetic. Approval demonstrates an operator decision without authenticating the operator. ORBIT sends no satellite commands and calls no AI service.

## Developer checks

With a current Node.js LTS release, run the following from the project folder.

```sh
node check.cjs
```

Expect two `PASS` lines. The [test script](check.cjs) checks the three scenarios, unsafe choices, approval requirements, guided retries and runbook results using a simulated DOM.

Edit [index.html](index.html) for layout and styling or [app.js](app.js) for telemetry, scenario definitions, validation and report generation. The [plain-text guide](README.txt) travels with the offline copy.
