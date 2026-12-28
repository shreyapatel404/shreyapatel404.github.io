/* =====================================================================
   PART 1: YOUR CONTENT. This is the part you edit.

   - Keep the quotes, commas and brackets exactly where they are.
   - An evidence item with url: "" stays hidden. Paste a link between the
     quotes and it becomes a working button.
   ===================================================================== */

const REPO = "https://github.com/shreyapatel404/suricata-ids-ips-lab";

// Projects appear in this order, hardest first.
// A project with a "status" line shows a badge and is worded as a plan.
// When SessionTrace is finished: delete its status line, rewrite "did" and
// "outcome" with what really happened, fill in the table and add your links.
const PROJECTS = [
  {
    id: "sessiontrace",
    status: "In progress",
    title: "SessionTrace: evicting an attacker from Microsoft 365",
    summary: "Resetting a password doesn't always remove someone who has stolen a signed-in session. I'm simulating that attack in a test company, then timing three responses to see which one really ends the attacker's access.",
    steps: ["Simulate the stolen session", "Detect it in Sentinel", "Rebuild the timeline", "Time three responses"],
    what: "A business email compromise, played from both sides. In a Microsoft 365 test company with made-up employees, I act as the attacker who takes over a mailbox, then switch to the investigator who has to find them, remove them and prove they're gone.",
    why: "Signing in gives the browser a session, much like a wristband at an event: while it's valid, nobody asks for the password again. An attacker who steals it can get past multi-factor authentication, and may still be inside after the password changes. I want to measure that gap, not assume it.",
    objective: "Find out how long an attacker keeps access after each of three common responses, and turn the answer into a response order a security team could follow.",
    tools: ["Microsoft Sentinel", "KQL", "Microsoft Defender", "Entra ID", "PowerShell", "Jira"],
    did: [
      "<strong>Attack.</strong> Reuse a test user's session from a second computer, hide finance replies with an inbox rule, read their mail and send a fake invoice. Every action is logged with its exact time, so I can check my detections against the truth.",
      "<strong>Detect.</strong> Write five KQL rules that follow the attack: a session used from two networks, a new sign-in method after a suspicious login, a rule that hides mail, unusually heavy mailbox reading, and a payment email sent soon after the other warning signs.",
      "<strong>Tune.</strong> Separate real theft from normal life. A VPN or a phone switching networks can look just like a stolen session.",
      "<strong>Investigate.</strong> Join the sign-in, email and audit logs into one timeline of what the attacker touched.",
      "<strong>Measure.</strong> Run each response three times while a script checks every 30 seconds whether the attacker still has access."
    ],
    skills: ["Cloud incident response", "SIEM detection with KQL", "Identity security", "Phishing investigation", "PowerShell automation", "Case documentation"],
    outcome: "No results yet. These are the three responses I'm comparing. The most thorough one isn't guaranteed to be the fastest, so I'll publish whatever the timings show.",
    table: {
      head: ["Response", "What it does", "Time to lose access"],
      rows: [
        ["Password only", "Reset the password", "Not measured yet"],
        ["Password and sessions", "Reset the password and end every active session", "Not measured yet"],
        ["Full cleanup", "Block the account, remove the attacker's device, sign-in method and inbox rule, end sessions, reset the password, then unblock", "Not measured yet"]
      ]
    },
    limits: "This is a simulated attack in a trial environment, using only accounts I control. A small test company has far less background noise than a real one, and three runs per response will show a pattern, not a guarantee.",
    relevance: "In this kind of fraud, the fake invoice comes from a real colleague's mailbox, so people trust it. If the case is closed after a password reset while the attacker still has a live session, the fraud can carry on.",
    evidence: [
      { type: "GitHub repository", note: "Rules, script and cleaned logs", url: "" },
      { type: "Incident report", note: "What happened and the lessons learned", url: "" },
      { type: "Results", note: "Timings for all nine runs", url: "" },
      { type: "Screenshots", note: "Sentinel alerts and timeline", url: "" },
      { type: "Demo", note: "Short video walkthrough", url: "" }
    ]
  },
  {
    id: "ids-lab",
    steps: ["Deploy the sensors", "Write and test rules", "Attack from Kali", "Triage and investigate"],
    title: "Intrusion detection and prevention lab",
    summary: "A two-machine lab where Kali attacks and Suricata watches. I wrote the detection rules, tested them, tuned out the noise and investigated the alerts down to the packets.",
    facts: [
      ["12", "detection rules, plus 2 that block"],
      ["305 → 9", "alerts for the same attacks after tuning"],
      ["2", "written investigations with a verdict"]
    ],
    what: "A Kali machine sends attack traffic to an Ubuntu machine running Suricata. Custom rules raise alerts, a Python script ranks them, and each investigation traces an alert back to its packets. Most of the detections are also written for Snort.",
    why: "Installing an IDS is the easy part. I wanted to learn what happens after that: writing rules that can be trusted, and dealing with the alerts they create.",
    objective: "Detect common network and web attacks, block the clear-cut ones, and prove each rule works without flagging normal traffic.",
    tools: ["Suricata 8", "Snort 2.9", "Kali Linux", "Ubuntu", "Nmap", "Nikto", "Python", "Scapy", "pytest", "Bash"],
    did: [
      "Wrote 12 Suricata rules covering scans, SSH connection bursts, web attacks, DNS tunnelling and root shell output, then 2 blocking rules for inline mode.",
      "Built automated tests that replay attack and harmless traffic. One harmless sample is a search for “student union events”, which a careless SQL injection rule would flag.",
      "Wrote a triage script that ranks sources by the variety of their activity, so a scan followed by a web attack outranks 500 copies of one alert.",
      "Investigated a port scan (real, 2 of 1,000 ports open) and an SQL injection attempt (real, but it failed).",
      "Found Shellshock probes in the web server log that my rules had missed, and added a rule for them."
    ],
    skills: ["Detection rule writing", "Alert triage", "False positive tuning", "Packet analysis", "Log correlation", "MITRE ATT&CK mapping", "Test automation"],
    outcome: "Every attack in the table below was detected, and the two with blocking rules were stopped in prevention mode. Limiting two noisy rules cut the alerts for one attack run from 305 to 9, with all five detections still firing.",
    table: {
      head: ["Attack from Kali", "Detection mode", "Prevention mode"],
      rows: [
        ["Ping burst and port scans", "Detected", "No blocking rule"],
        ["SSH connection burst", "Detected", "No blocking rule"],
        ["SQL injection", "Detected, page returned", "Blocked"],
        ["Path traversal", "Detected, refused by server", "Blocked"],
        ["Nikto web scan", "Detected", "No blocking rule"]
      ]
    },
    limits: "A slow scan stays under the threshold, web rules can't see inside HTTPS, and the SSH rule can't tell a failed login from a successful one. Tuning also means a scan of only ports 80 and 443 is now missed.",
    relevance: "Security teams lose real attacks in noisy alerts. This project practises the daily work of a security operations center: tune the rule, check the evidence, decide if it's real, and say what to do next.",
    evidence: [
      { type: "GitHub repository", note: "Rules, tests and scripts", url: REPO },
      { type: "Write-up: port scan", note: "Investigation 1", url: REPO + "/blob/main/evidence/investigation-1-port-scan.md" },
      { type: "Write-up: SQL injection", note: "Investigation 2", url: REPO + "/blob/main/evidence/investigation-2-sql-injection.md" },
      { type: "Tuning results", note: "Alert counts before and after", url: REPO + "/blob/main/evidence/tuning-results.md" },
      { type: "Triage report", note: "Ranked alerts with verdicts", url: REPO + "/blob/main/evidence/triage.md" },
      { type: "Technical documentation", note: "Lab setup and test plan", url: REPO + "/tree/main/docs" },
      { type: "Screenshots", note: "", url: "" },
      { type: "Demo", note: "", url: "" }
    ]
  },
  {
    id: "malware-analysis",
    title: "Malware behavior analysis",
    summary: "Static and behavioral analysis to find out what a sample changes, how it persists and what to look for.",
    steps: ["Examine the sample statically", "Observe its behavior", "Identify persistence", "Document indicators of compromise"],
    what: "An analysis of malware from two sides: inspecting it without running it, then observing its behavior on a system.",
    why: "Detection rules are only as good as the understanding behind them. I wanted to see where indicators come from, not only use a list of them.",
    objective: "Identify indicators of compromise and persistence mechanisms that a defender could search for.",
    tools: ["Static analysis", "Behavioral analysis", "Process analysis", "Registry analysis", "Network analysis"],
    did: [
      "Performed static analysis of the malware.",
      "Examined its processes, registry artifacts and file-system changes.",
      "Analyzed its network communications.",
      "Identified indicators of compromise and persistence mechanisms, and documented them for detection use."
    ],
    skills: ["Static malware analysis", "Behavioral analysis", "Indicator identification", "Persistence analysis", "Technical documentation"],
    outcome: "Documented indicators and persistence mechanisms that can support threat detection.",
    relevance: "Knowing how malware survives a restart and what it contacts lets a team find other infected machines and confirm a cleanup worked.",
    evidence: [
      { type: "Write-up", note: "", url: "" },
      { type: "Screenshots", note: "", url: "" },
      { type: "Technical documentation", note: "", url: "" },
      { type: "GitHub repository", note: "", url: "" },
      { type: "Demo", note: "", url: "" }
    ]
  },
  {
    id: "breach-investigation",
    title: "Insider breach investigation",
    summary: "A simulated insider attack, reconstructed from deleted files, network traffic and email.",
    steps: ["Recover deleted evidence", "Analyze network and email artifacts", "Reconstruct the timeline", "Report systems and control gaps"],
    what: "A digital forensics investigation of a simulated insider attack. The job was to work out what the attacker did, when they did it and which systems were touched.",
    why: "Insiders already have access, so there may be no obvious break-in to find. I wanted to practise building a case from scattered traces.",
    objective: "Recover the evidence, reconstruct the attacker's activity in order and identify the control gaps that allowed it.",
    tools: ["FTK Imager", "Autopsy", "Wireshark"],
    did: [
      "Examined disk evidence with FTK Imager and Autopsy, and recovered deleted files.",
      "Analyzed network traffic in Wireshark alongside email artifacts.",
      "Combined those sources into one timeline of the attacker's activity.",
      "Identified the affected systems and security control gaps, and documented the findings."
    ],
    skills: ["Digital forensics", "Evidence recovery", "Timeline reconstruction", "Email analysis", "Report writing"],
    outcome: "A documented account of the attack: its timeline, the systems affected and the security control gaps, written to support incident response.",
    relevance: "After an incident, a company needs to know what was taken, how, and what to fix. That answer depends on evidence from several sources telling the same story.",
    evidence: [
      { type: "Write-up", note: "", url: "" },
      { type: "Screenshots", note: "", url: "" },
      { type: "Technical documentation", note: "", url: "" },
      { type: "GitHub repository", note: "", url: "" },
      { type: "Demo", note: "", url: "" }
    ]
  }
];

/* TRYHACKME. Add your number of rooms and profile link to show this card. */
const TRYHACKME = {
  rooms: "",       // for example "45"
  areas: [],       // for example ["Networking", "Linux", "Web"]
  profile: "",     // for example "https://tryhackme.com/p/your-name"
  writeup: ""      // optional link to a write-up
};

const LEARNING = [
  {
    name: "Hack The Box Academy",
    text: "Completed modules on the daily work of a security operations center: handling incidents, hunting through logs, reading network traffic and writing detections.",
    areas: [
      "Incident Handling Process",
      "Security Monitoring & SIEM Fundamentals",
      "Windows Event Logs & Finding Evil",
      "Introduction to Threat Hunting & Hunting With Elastic",
      "Understanding Log Sources & Investigating with Splunk",
      "Intro to Network Traffic Analysis",
      "Intermediate Network Traffic Analysis",
      "Working with IDS/IPS",
      "YARA & Sigma for SOC Analysts"
    ],
    links: []
  },
  {
    name: "Home lab",
    text: "Two virtual machines on a private network: Kali Linux for generating test attacks, and Ubuntu for detecting them. I use it to try a technique, see what it leaves behind and write a rule for it.",
    areas: ["Network detection", "Linux", "Packet capture", "Web attacks"],
    links: [["See how I built this lab on GitHub", REPO + "/blob/main/docs/lab-setup.md"]]
  },
  {
    name: "Graduate study",
    text: "My master's at UNC Charlotte covered both sides of security, from penetration testing and malware analysis to forensics and enterprise protection.",
    areas: ["Penetration testing", "Malware analysis", "Computer forensics", "Network security", "Secure programming", "Applied cryptography"],
    links: []
  }
];

/* SKILLS. "used" = has public evidence on GitHub (highlighted). "also" = other skills you have.
   "project" is the id of the project the row links to. */
const SKILLS = [
  { area: "Threat detection", used: ["Suricata", "Snort", "Detection rules", "Alert tuning", "MITRE ATT&CK"], also: ["Microsoft Sentinel", "KQL", "Splunk", "Elastic", "Kibana", "YARA", "Sigma", "EDR"], project: "ids-lab" },
  { area: "Incident response", used: ["Alert triage", "Log analysis", "Packet analysis", "Investigation reports"], also: ["Microsoft Defender", "Entra ID", "Threat hunting", "Windows event logs", "Security monitoring", "TCP/IP"], project: "ids-lab" },
  { area: "Digital forensics", used: [], also: ["Autopsy", "FTK Imager", "Wireshark", "Evidence recovery", "Timeline reconstruction", "KAPE"], project: "breach-investigation" },
  { area: "Malware analysis", used: [], also: ["Static analysis", "Behavioral analysis", "IOCs", "Persistence analysis"], project: "malware-analysis" },
  { area: "Security testing", used: ["Kali Linux", "Nmap", "Nikto"], also: ["Burp Suite", "Vulnerability assessment", "Penetration testing"], project: "ids-lab" },
  { area: "Systems and code", used: ["Python", "Linux", "Bash"], also: ["PowerShell", "Windows", "Java", "C/C++", "SQLite", "Scikit-learn"], project: "ids-lab" }
];

/* EXPERIENCE. Newest first. */
const EXPERIENCE = [
  {
    title: "Finding out why the lab won't work",
    role: "Teaching Assistant",
    org: "UNC Charlotte",
    when: "Aug to Dec 2026",
    text: "A student sees one error message, but the cause could be Windows, Linux, the network or their own code. I helped 85 students work through that puzzle in operating systems, networking and competitive cyber defense, and tried to leave them able to solve the next one alone.",
    learned: "Explaining a problem clearly is half of fixing it. That matters just as much when I'm writing up an incident for someone who wasn't there."
  },
  {
    title: "Learning what normal looks like",
    role: "Cybersecurity Intern",
    org: "CyberPedia",
    when: "May to Nov 2024",
    text: "This is where packets and logs became familiar. I looked through Wireshark captures and system activity for behavior that didn't fit, flagged what could be a concern and wrote up what I found. I also set up and repaired the Linux and Windows systems behind the work.",
    learned: "You can't spot the unusual until you know the usual, and a finding nobody else can follow isn't finished."
  },
  {
    title: "Questioning what the model says",
    role: "Machine Learning Intern",
    org: "Edunet and SAP",
    when: "Jan to Apr 2024",
    text: "I supported Python machine learning projects from the practical side: running experiments on structured data, fixing code and environments that broke, and presenting how well each model performed.",
    learned: "A result is only as good as the data behind it. I bring the same doubt to a detection rule: what did it miss, and what did it flag by mistake?"
  }
];

/* =====================================================================
   PART 2: HOW THE PAGE WORKS. You don't need to edit below this line.
   ===================================================================== */

const $ = (selector) => document.querySelector(selector);

const chips = (items) => `<ul class="chips">${items.map((i) => `<li>${i}</li>`).join("")}</ul>`;
const link = (label, url) => `<a href="${url}" target="_blank" rel="noopener">${label}</a>`;

/* ---------- Alert dots in the hero ---------- */
const RULES = [
  { name: "Admin page probe", before: 237, after: 1, color: "var(--violet)" },
  { name: "Shellshock attempt", before: 61, after: 1, color: "var(--red)" },
  { name: "SQL injection", before: 5, after: 5, color: "#f5f0ff" },
  { name: "Port scan", before: 1, after: 1, color: "#ffb3bd" },
  { name: "Web scanner", before: 1, after: 1, color: "#7f5ae6" }
];

$("#dots").innerHTML = RULES.map((rule) =>
  Array.from({ length: rule.before }, (_, i) =>
    `<i class="${i >= rule.after ? "cut" : ""}" style="--c:${rule.color};--d:${(i % 40) * 8}ms"></i>`
  ).join("")
).join("");

function showAlerts(state) {
  $("#dots").classList.toggle("tuned", state === "after");
  $("#alert-count").textContent = RULES.reduce((sum, rule) => sum + rule[state], 0);
  $("#legend").innerHTML = RULES.map((rule) =>
    `<li style="--c:${rule.color}"><i></i><span>${rule.name}</span><b>${rule[state]}</b></li>`
  ).join("");
  document.querySelectorAll(".toggle button").forEach((button) =>
    button.setAttribute("aria-pressed", String(button.dataset.state === state)));
}
document.querySelectorAll(".toggle button").forEach((button) =>
  button.addEventListener("click", () => showAlerts(button.dataset.state)));
showAlerts("before");

/* ---------- Project cards ---------- */
const icon = (shapes) => `<svg viewBox="0 0 120 120" fill="none" stroke="#b98aff" stroke-width="3" aria-hidden="true">${shapes}</svg>`;
const ART = {
  "sessiontrace": icon(`<path d="M12 34h72v50H12z" fill="#1e1238"/><path d="M12 34l36 28 36-28"/><circle cx="84" cy="80" r="25" fill="#351d66"/><path d="M84 64v16l11 8" stroke="#ff5c6e"/><path d="M78 47h12" stroke-width="6"/>`),
  "ids-lab": icon(`<circle cx="60" cy="60" r="50"/><circle cx="60" cy="60" r="32" stroke="#7a4fd0"/><circle cx="60" cy="60" r="14" stroke="#7a4fd0"/><path d="M60 60L60 10A50 50 0 0 1 103 35Z" fill="#b98aff55" stroke="none"/><path d="M60 60L103 35"/><circle cx="82" cy="78" r="6" fill="#ff5c6e" stroke="none"/><circle cx="82" cy="78" r="12" stroke="#ff5c6e"/>`),
  "breach-investigation": icon(`<path d="M22 12h46l18 18v72H22z" fill="#1e1238"/><path d="M68 12v18h18M34 44h38M34 58h26M34 72h18" stroke="#7a4fd0"/><circle cx="74" cy="74" r="21" fill="#351d66"/><path d="M89 89l20 20" stroke-width="8"/><path d="M66 74h16M74 66v16" stroke="#ff5c6e"/>`),
  "malware-analysis": icon(`<path d="M40 48L16 36M38 66H10M42 84L18 100M80 48l24-12M82 66h28M78 84l24 16M50 28L40 12M70 28l10-16"/><ellipse cx="60" cy="68" rx="23" ry="32" fill="#1e1238"/><path d="M42 46c4-24 32-24 36 0z" fill="#ff5c6e" stroke="#ff5c6e"/><path d="M60 48v52" stroke="#7a4fd0"/>`)
};
document.querySelectorAll("[data-art]").forEach((el) => { el.innerHTML = ART[el.dataset.art]; });
const badge = (p) => p.status ? `<span class="status">${p.status}</span>` : "";
const factList =(facts) => `<dl class="facts">${facts.map(([n, t]) => `<div><dt>${n}</dt><dd>${t}</dd></div>`).join("")}</dl>`;

$("#project-cards").innerHTML = PROJECTS.map((p) => `
  <article class="card">
    <div class="card-art">${ART[p.id] || icon(`<path d="M24 24h72v72H24zM24 44h72"/>`)}</div>
    <div class="card-body">
      ${badge(p)}
      <h3><a href="#project-${p.id}">${p.title}</a></h3>
      <p>${p.summary}</p>
      ${p.facts ? factList(p.facts) : ""}
      ${chips(p.tools.slice(0, 7))}
      ${p.steps ? `<ul class="steps">${p.steps.map((s) => `<li>${s}</li>`).join("")}</ul>` : ""}
      <span class="open" aria-hidden="true">Open project</span>
    </div>
  </article>`).join("");

/* ---------- Shield and network animation ---------- */
{
  const canvas = $("#net");
  const g = canvas.getContext("2d");
  const TAU = Math.PI * 2;
  const COUNT = 14;
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  let W = 0, H = 0, visible = true, last = 0, clock = 3;

  const nodes = Array.from({ length: COUNT }, (_, i) => ({ angle: i / COUNT * TAU + (i % 3) * .12, reach: [.98, .8, .9][i % 3], size: [6, 4, 5][i % 3] }));
  const packets = Array.from({ length: 18 }, (_, i) => ({ node: i * 5 % COUNT, t: i / 18, speed: .16 + (i % 5) * .03, bad: i % 4 === 0 }));
  const place = (n) => [W / 2 + Math.cos(n.angle + clock * .03) * W * .47 * n.reach, H / 2 + Math.sin(n.angle + clock * .03) * H * .46 * n.reach];

  const circle = (x, y, r, fill, stroke, width) => {
    g.beginPath(); g.arc(x, y, r, 0, TAU);
    if (fill) { g.fillStyle = fill; g.fill(); }
    if (stroke) { g.strokeStyle = stroke; g.lineWidth = width; g.stroke(); }
  };
  const line = (x1, y1, x2, y2, color, width) => {
    g.strokeStyle = color; g.lineWidth = width;
    g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke();
  };
  const ring = (r, color, width, dash, offset) => {
    g.setLineDash(dash); g.lineDashOffset = offset;
    circle(W / 2, H / 2, r, null, color, width);
    g.setLineDash([]);
  };
  const shield = (k, fill, stroke) => {
    const x = W / 2, y = H / 2;
    g.beginPath(); g.moveTo(x, y - k); g.lineTo(x + k * .8, y - k * .68); g.lineTo(x + k * .8, y);
    g.quadraticCurveTo(x + k * .72, y + k * .66, x, y + k);
    g.quadraticCurveTo(x - k * .72, y + k * .66, x - k * .8, y);
    g.lineTo(x - k * .8, y - k * .68); g.closePath();
    if (fill) { g.fillStyle = fill; g.fill(); }
    if (stroke) { g.strokeStyle = stroke; g.lineWidth = 2.5; g.stroke(); }
  };

  function draw(dt) {
    clock += dt;
    g.clearRect(0, 0, W, H);
    const R = Math.min(W, H) * .31;
    const points = nodes.map(place);
    points.forEach((p, i) => {
      line(...p, W / 2, H / 2, "#7a4fd088", 1);
      line(...p, ...points[(i + 1) % COUNT], "#7a4fd044", 1);
    });
    circle(W / 2, H / 2, R, "#0e0620ee");
    ring(R, "#b98aff", 2.5, [R * .5, R * .12], clock * 14);
    ring(R * .87, "#7a4fd0", 5, [3, 9], -clock * 9);

    for (const p of packets) {
      p.t += p.speed * dt;
      if (p.t > 1.12) { p.t = 0; p.node = (p.node + 5) % COUNT; }
      const [x, y] = points[p.node];
      const dx = W / 2 - x, dy = H / 2 - y, d = Math.hypot(dx, dy);
      if (p.bad) { // red traffic stops at the ring
        const q = Math.min(p.t, 1) * (d - R) / d, X = x + dx * q, Y = y + dy * q;
        if (p.t < .94) {
          circle(X, Y, 5, "#ff5c6e");
          line(X, Y, X - dx * .09, Y - dy * .09, "#ff5c6e88", 3);
        } else {
          const e = (p.t - .94) / .18;
          g.globalAlpha = Math.max(0, 1 - e);
          circle(X, Y, 5 + e * 24, null, "#ff5c6e", 3);
          g.globalAlpha = 1;
        }
      } else if (p.t < 1) { // violet traffic passes through
        const q = p.t * (d - R * .62) / d;
        circle(x + dx * q, y + dy * q, 3.5, "#b98aff");
      }
    }
    points.forEach((p, i) => circle(...p, nodes[i].size, "#120a24", "#b98aff", 2));

    const k = R * .58;
    const fill = g.createLinearGradient(W / 2 - k, H / 2 - k, W / 2 + k, H / 2 + k);
    fill.addColorStop(0, "#d3b0ff"); fill.addColorStop(1, "#7c3aed");
    shield(k * 1.13, null, "#b98aff66");
    shield(k, fill);
    g.fillStyle = "#1a0838"; g.fillRect(W / 2 - k * .34, H / 2 - k * .12, k * .68, k * .54);
    g.strokeStyle = "#1a0838"; g.lineWidth = k * .12;
    g.beginPath(); g.arc(W / 2, H / 2 - k * .14, k * .22, Math.PI, TAU); g.stroke();
    circle(W / 2, H / 2 + k * .1, k * .08, "#d3b0ff");
    g.fillRect(W / 2 - k * .03, H / 2 + k * .1, k * .06, k * .18);
  }

  new ResizeObserver(() => {
    const scale = Math.min(devicePixelRatio || 1, 2);
    W = canvas.clientWidth; H = canvas.clientHeight;
    canvas.width = W * scale; canvas.height = H * scale;
    g.setTransform(scale, 0, 0, scale, 0, 0);
    if (W) draw(0);
  }).observe(canvas);
  new IntersectionObserver((entries) => { visible = entries[0].isIntersecting; }).observe(canvas);
  const tick = (time) => {
    const dt = Math.min((time - last) / 1000, .05);
    last = time;
    if (visible && !calm.matches && W && !$("#viewer").open) draw(dt);
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

/* ---------- Project viewer ---------- */
const viewer = $("#viewer");
const pageTitle = document.title;

function evidenceHtml({ evidence: items, status }) {
  const ready = items.filter((e) => e.url);
  const missing = items.filter((e) => !e.url);
  const cells = ready.map((e) => `<li>${link(`${e.type}<small>${e.note}</small>`, e.url)}</li>`);
  const list = cells.length ? `<ul class="evidence">${cells.join("")}</ul>` : "";
  const note = !ready.length
    ? status
      ? `<p>I'll publish these when the work is finished:</p><ul>${missing.map((e) => `<li><strong>${e.type}.</strong> ${e.note}</li>`).join("")}</ul>`
      : `<p>The files for this project aren't published yet. <a href="mailto:shreyaskp2003@gmail.com">Email me</a> and I'll talk you through it.</p>`
    : "";
  return list + note;
}

function projectHtml(p) {
  const row = (title, body) => `<section class="row"><h3>${title}</h3><div>${body}</div></section>`;
  const table = p.table
    ? `<div class="table-scroll"><table><thead><tr>${p.table.head.map((h) => `<th scope="col">${h}</th>`).join("")}</tr></thead>
       <tbody>${p.table.rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`
    : "";
  const wip = Boolean(p.status);
  return `
    ${badge(p)}
    <h2 id="viewer-title">${p.title}</h2>
    <p class="what">${p.what}</p>
    <div class="pair">
      <section><h3>${wip ? "Why I'm doing it" : "Why I did it"}</h3><p>${p.why}</p></section>
      <section><h3>Objective</h3><p>${p.objective}</p></section>
    </div>
    ${row("Tools and techniques", chips(p.tools))}
    ${row(wip ? "The plan" : "What I did",`<ul>${p.did.map((d) => `<li>${d}</li>`).join("")}</ul>`)}
    ${row("Outcome", `<p>${p.outcome}</p>${table}`)}
    ${p.limits ? row("Known limits", `<p>${p.limits}</p>`) : ""}
    ${row(wip ? "Skills I'm building" : "Skills developed", chips(p.skills))}
    ${row("Why it matters", `<p>${p.relevance}</p>`)}
    ${row("Evidence", evidenceHtml(p))}`;
}

// Each project has its own address (#project-ids-lab), so you can send a recruiter straight to one.
function syncViewer() {
  const project = PROJECTS.find((p) => location.hash === `#project-${p.id}`);
  if (!project) {
    if (viewer.open) viewer.close();
    return;
  }
  $("#viewer-body").innerHTML = projectHtml(project);
  document.title = `${project.title} | Shreya Patel`;
  if (!viewer.open) viewer.showModal();
  viewer.scrollTop = 0;
}

viewer.addEventListener("close", () => {
  document.title = pageTitle;
  if (location.hash.startsWith("#project-")) {
    location.hash = "all-projects"; // matches no element, so the page keeps its place
  }
});
viewer.addEventListener("click", (event) => { if (event.target === viewer) viewer.close(); });
$("#viewer-close").addEventListener("click", () => viewer.close());
window.addEventListener("hashchange", syncViewer);

/* ---------- Other sections ---------- */
const textItem = (i) => `<article class="item"><h3>${i.name}</h3><p>${i.text}</p>${chips(i.areas)}
  ${i.links.map(([label, url]) => `<p>${link(label, url)}</p>`).join("")}</article>`;

const tryHackMe = TRYHACKME.rooms && TRYHACKME.profile
  ? `<article class="item"><h3>TryHackMe</h3><p>${TRYHACKME.rooms} rooms completed.</p>${chips(TRYHACKME.areas)}
     <p>${link("View my profile", TRYHACKME.profile)}</p>
     ${TRYHACKME.writeup ? `<p>${link("Read a write-up", TRYHACKME.writeup)}</p>` : ""}</article>`
  : "";
$("#learning-list").innerHTML = LEARNING.map(textItem).join("") + tryHackMe;

const projectName = (id) => PROJECTS.find((p) => p.id === id).title.split(":")[0];

$("#skill-list").innerHTML = SKILLS.map((s) => `
  <div class="skill-row">
    <h3>${s.area}</h3>
    <ul class="skill-tools">${s.used.map((t) => `<li class="used">${t}</li>`).join("")}${s.also.map((t) => `<li>${t}</li>`).join("")}</ul>
    <a href="#project-${s.project}">${projectName(s.project)}</a>
  </div>`).join("");

$("#experience-list").innerHTML = EXPERIENCE.map((e) => `
  <article class="job">
    <div class="job-where"><p class="when">${e.when}</p><p><strong>${e.role}</strong><br>${e.org}</p></div>
    <div><h3>${e.title}</h3><p>${e.text}</p><p class="learned"><strong>What stayed with me.</strong> ${e.learned}</p></div>
  </article>`).join("");

/* ---------- Scroll to a section, and the email button ---------- */
document.addEventListener("click", (event) => {
  const a = event.target.closest('a[href^="#"]:not(.skip, [href^="#project-"])');
  const target = a && $(a.getAttribute("href"));
  if (!target || event.ctrlKey || event.metaKey || event.shiftKey) return;
  event.preventDefault();
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  target.scrollIntoView({ behavior: calm ? "auto" : "smooth" });
});

// Some visitors have no email app, so the button copies the address as well.
$("#email").addEventListener("click", (event) => {
  const address = event.currentTarget.href.replace("mailto:", "");
  const note = $("#email-note");
  const show = () => { note.textContent = `My email is ${address}`; };
  if (!navigator.clipboard) return show();
  navigator.clipboard.writeText(address).then(() => { note.textContent = "My email address is copied, ready to paste."; }, show);
});

/* ---------- Mobile menu ---------- */
const menuButton = $(".menu-btn");
function setMenu(open) {
  $("#nav").classList.toggle("open-menu", open);
  menuButton.setAttribute("aria-expanded", String(open));
}
menuButton.addEventListener("click", () => setMenu(menuButton.getAttribute("aria-expanded") !== "true"));
$("#nav").addEventListener("click", () => setMenu(false));
document.addEventListener("keydown", (event) => { if (event.key === "Escape") setMenu(false); });

syncViewer();
