# Admissions-officer review: instructions for the next session

Written 2026-12-04. It reviews the live site (`index.html`, `crimson/`, `foxslide/`, `rov/`, `community/`, `about/`) and the CV (`_cv/cv.html` → `cv.pdf`) the way an admissions officer would read them. That means an officer for a Mechanical Engineering or Mechatronics program abroad, or a scholarship committee. Folders starting with `_` are not published by GitHub Pages, so this file stays private to the repo.

**How to use this file (next session):**
1. Read the ground rules.
2. Ask the owner the questions in **Part 1** in one batch. Several changes depend on the answers.
3. Do the **Part 2** changes. They need no new facts, so you can start them while waiting for answers.
4. Do the **Part 3** changes, but only those whose answers you have.
5. Run the **Part 4** checks, rebuild `cv.pdf`, then commit and push.

## Status (updated 2026-12-05)

Owner's answers (2026-12-05), in short: Q1 Zhanggir. Q2 team AXIS, Ranger class (did not say which "first" claim). Q3 qualified 2026, has MATE's invitation (not public), did not go: visas arrived a day before. Q4 member of both teams; off Bolt.m3 Sep 2025–Feb 2026, rejoined in Feb 2026 to help. Q5 yes (mentored Bolt.m3 later); Sirius = #33422, NERV = #32957 (found on ftc-events). Q6 bevel gears lost ~10% of speed, belts ~5% (replaces "9%"); 0.17 s method not given. Q7 masses unknown. Q8 a Fusion shape-optimization photo of Crimson's outer side plate. Q9 drivetrain of the Worlds robot; transfer and turret now. Q10 IELTS 17 Sep (year not given), L7.5 R9.0 W6.5 S6.0; AP CSA 5; no SAT/UNT. Q11 grad June 2030; Calculus 1, Linear Algebra, Sociology and Politics. Q12 does not want olympiads shown. Q13 OK to "pulled me into"; wants to study materials ("kept me alive" kept). Q14 Almaty; transcript name = National School of Physics and Mathematics. Q15 one teaching photo; Shabyttan Drive folder. Q16 473 members; student government and coach role at NSPM. Q17 Flutter. Q18 none yet.

Done on branch `claude/dreamy-lovelace-suw4tj` (not yet on `main`): Part 2, plus C1, C2 (unified on "Kazakhstan's first MATE ROV team" until the owner confirms more), C3, C4 (softened to "one of Kazakhstan's leading schools"), C9, C10, C11 (no change), C12, C14, C15 (belt numbers), C16 (shape optimization only), C17 (partly), C18 (faces of the students blurred), C19 (Shabyttan only), C20, C21, C24. Removed the Bolt.m3 Innovate Award (Jan 2026) from About, since the owner was not on the team then; did not add its 2026 Connect 2nd place.

Follow-up answers (2026-12-05): "Kazakhstan's first" stands (no team from Kazakhstan had registered for MATE ROV before AXIS). IELTS September 2025; show only overall and Reading 9.0. The shape optimization guided Crimson's pocketing, which cut the robot from 13.5 to 11.5 kg. Shabyttan in Tech #1 (drivetrains), #2 (intakes and transfer), #3 (lifts and extensions) are Bolt.m3 issues that credit seven members, so the site says "with my teammates"; covers are on Community, the PDFs stay on Drive.

Still open: other masses (Foxslide, ROV); how 0.17 s was measured; a second quote (C22); more evidence links (CAD course, engineering portfolios, public CAD model).

---

## Ground rules (decisions already made: do not re-open them)

- **Never invent a fact, number, date, name or link.** If the owner has not given it, leave it out. Do not add a `class="todo"` placeholder. Placeholders must never reach `main` (see README).
- The school is called **NSPM (National School of Physics and Mathematics)** everywhere; the owner chose this. The only exception is change C4, which adds the local name once.
- The site is **English-first** and uses **US spelling** (it already says "aluminum", "center", "organized").
- The CV stays **one A4 page**. Edit `_cv/cv.html`, run `node _cv/build.js`, then check `pdfinfo cv.pdf` shows `Pages: 1`.
- Keep team credit and individual credit apart. The site already does this well ("Design (team)", "The design choices on this page belong to all of us"). Do not blur it.
- The site has two audiences: universities abroad and companies in Kazakhstan. Do not cut what companies need, such as the internship line or the skills.
- The owner speaks Russian and Kazakh and is comfortable in English. Ask the Part 1 questions in English and keep them short.

## Overall verdict (for context)

What already works: the design is clean and fast; every page shows failed versions and a lesson; team and individual credit are kept apart; official FTC results are linked; the CV fits on one page; and there is a named mentor quote. That puts it above most applicant portfolios.

What would hurt it with an officer, roughly in order:
1. **A few claims fall apart when the officer clicks or compares.** Officers check. One inconsistency makes them doubt everything else.
2. **There is no context for readers who don't know robotics.** An officer does not know what a "Connect Award" or a "Premier Event" is, or how big FTC is. The main awards on Crimson are outreach awards, framed next to speed numbers.
3. **The academic profile is thin.** There is no university coursework, no test-score line, no olympiad results, and the "why" is not explained.
4. **The engineering depth claimed is not shown.** The site's thesis is about mass, yet no masses are given. "Stress simulation" is listed as a skill but never shown. The 9% and 0.17 s figures have no measurement method.

---

## What the official results show (checked 2026-12-04 on ftc-events.firstinspires.org)

Use these facts. Do not re-fetch unless you need more. `t.me` could not be reached from the session, so the Telegram member count is **not** verified (see Q16).

**Bolt.m3 #22801, 2024–25 (Crimson)**
- Events: Almaty Regional (rank 12/26); Almaty Qualifier (rank 20/34, playoffs 0–2); Kazakhstan Central Asia Championship, Janibek Division (rank 17/30); New England Premier Event, Courville Division (rank 25/26).
- Awards: Connect Award (NE Premier Event, Courville); Connect Award (KZ Central Asia Championship); Motivate Award (Almaty Qualifier); Connect Award 2nd Place (Almaty Regional). The site matches these.

**Bolt.m3 #22801, 2025–26 (DECODE)**
- Events: Daryn Qualifier (rank 8/46, alliance captain, playoffs 2–2); KZ Central Asia Championship, Kerei Division (rank 8/40, playoffs 0–2).
- Awards: **Innovate Award sponsored by RTX** (Daryn Qualifier); **Connect Award 2nd Place** (KZ Central Asia Championship). **The second award appears nowhere on the site or the CV.**

**Foxslide #29029, 2025–26**. Astana. **Rookie year 2024**, so 2025–26 was its *second* season.
- FIRST Championship, Edison Division: rank 23/57, picked in round 2 by alliance 6, playoffs 0–2.
- KZ Central Asia Championship, Janibek Division: rank 2/38, alliance captain, Finalist Alliance.
- Awards: Innovate Award 3rd Place (KZ Championship); Inspire Award 2nd Place (Astana Regional, Daryn Qualifier); Think Award 2nd Place (Astana FIRST Qualifier); Control Award + Winning Alliance (Burabay FIRST Regional); Finalist Alliance (Astana Regional, Daryn Qualifier).
- **Lepsi FEST (June 2026) is an off-season event.** FIRST's page says it is not in the official record. Its Control Award and Winning Alliance must be labelled "off-season".

---

## Part 1: Questions to ask the owner first (one batch)

Each question names the changes that depend on it. Do not guess the answers.

- **Q1 — Name spelling.** What is the exact Latin spelling of the first name in your passport: Zhanggir or Zhangir? The site and CV say "Zhanggir", but your email says "zhangir". An officer matches the portfolio to the application, and the application must match the passport. → C1
- **Q2 — ROV "first" claim.** Which claim can you back up: "Kazakhstan's first MATE ROV team" or "Central Asia's first MATE ROV team"? The site currently uses both. Also: what is the team's name, and which MATE class did you compete in (for example Scout, Navigator, Ranger or Explorer)? → C2, C17
- **Q3 — ROV Worlds.** Which year did the team qualify for the MATE ROV World Championship, and how (a regional event, a video or document submission, an invitation)? Did the team actually go to Worlds? If it did, what was the result. If it didn't, give a one-line honest reason. Is there a link that proves the qualification (MATE results page, official letter, news article, social post)? → C2, C17
- **Q4 — Your role in 2025–26.** You list Bolt.m3 chief engineer until Feb 2026 *and* Foxslide CAD engineer from Mar 2025. Both teams played at the Daryn Qualifier and the 2026 KZ Championship. Were you an official member of both teams that season, or a member of one and an outside mentor to the other? What did you actually do on Bolt.m3's 2025–26 robot? It won the **Innovate Award** (a design award) at the Daryn Qualifier, plus Connect 2nd place at the Championship. → C3, C14, C24
- **Q5 — Mentored teams.** "4 FTC teams mentored" includes Bolt.m3, which was your own team. Did you mentor Bolt.m3 as an outsider at some point, for example after Feb 2026? What are the team numbers of **Sirius** and **NERV**, and which Premier Event or Championship did each reach? → C3
- **Q6 — Measurement methods.** How were these numbers obtained: the **0.17 s** (and 0.25 s, 0.8 s) transfer times, for example by counting video frames at what fps; and the **9% efficiency** gain from belts (measured how, or estimated)? Was Crimson's **real** top speed ever measured? → C15
- **Q7 — Masses.** Do you know the mass (kg) of Crimson at Rev 1, 2 and 3, of Foxslide's versions (at least V2 and V5), and of the ROV in air? The site's whole thesis is "less mass wins", but it gives no mass anywhere. → C16
- **Q8 — Simulation.** Do you have a Fusion 360 stress-simulation result (a screenshot) for any part, with the load case and the design change it led to? → C16
- **Q9 — Foxslide CAD.** Which Foxslide subsystems did you personally model (turret, intake, transfer, drivetrain, PTO/bridge)? Roughly what share of the CAD was yours, and which design changes were your idea? → C14
- **Q10 — Tests.** Your IELTS date and sub-scores? Did you take the **AP Computer Science A exam**? If so, what score. If not, "AP" must come off the CV. Do you have SAT/ACT or UNT (ЕНТ) scores you want to show? → C10
- **Q11 — KBTU.** Which courses are you taking this semester? What is your expected graduation year? Your first-semester GPA once it is out, probably January 2027? Are you applying abroad as a first-year or a transfer student, and for which intake (for example Fall 2027)? This is only for wording; the site does not have to say it. → C9
- **Q12 — Olympiads.** The About page says you were a computer science olympiad student. Did you place at any level (city, regional, republican, international)? Which year, and which place? → C11
- **Q13 — "Kept me alive."** The About page says "Engineering was the thing that kept me alive." An officer may read this as exaggeration, or as a sign of a personal crisis. Do you want to (a) keep it and add one or two sentences saying what you meant, (b) soften it, or (c) keep it exactly as is? Also: what do you want to study within Mechanical Engineering, and why? → C12
- **Q14 — NSPM facts.** Which city was your NSPM campus in? Roughly how many applicants are there per place, or what is the admission exam? What is the school's name on your official transcript (for example RFMSh / РФМШ)? → C4
- **Q15 — Photos and links.** Can you add: (a) one or two photos of *you* (at the CNC or workbench, teaching the CAD course, with the team at an event); (b) an in-water photo or video of the ROV; (c) links to the three *Shabyttan* guides, the CAD course syllabus or a lesson video, the Bolt.m3 and Foxslide engineering portfolios, and a public Onshape or GrabCAD model? Only add what is public and what the teams agree to share. → C18, C19
- **Q16 — Community numbers.** What is the FIRST KZ Engineers member count today (it must match what the Telegram link shows)? The session could not open t.me. For the "lead robotics coach" role (Jun 2025–Aug 2026): for which organization, and was it paid? For student government: which companies or how many mentors took part? → C20
- **Q17 — EverSafe.** What was the app built with (Flutter, Kotlin, Swift, …), and what did it do (for example an SOS button, a Bluetooth link to the bracelet, sharing location)? → C21
- **Q18 — Second voice.** Is there a second person who could give a one- or two-sentence quote: a Foxslide coach or member, a KBTU professor, or an industry mentor? → C22

---

## Part 2: Changes that need no new facts (do these first)

### C5 — Explain FTC and MATE to readers who don't know robotics *(highest impact)*
Officers don't know what these words mean. Add **short, factual** context the first time each term appears on a page. On the home page, put it in the awards strip or a small "What these mean" note under it. On About, put it in the Awards section. On the CV, add a few words in parentheses.
- FIRST Tech Challenge: what it is (an international high-school robotics competition run by FIRST), with the **current official** team and country counts. Look these up on firstinspires.org and use only figures you find there.
- Premier Event: what it is and how a team gets in.
- FIRST Championship playoffs. Use the verified fact: Foxslide was picked for **one of 6 playoff alliances out of 57 teams** in the Edison Division.
- Judged awards, one line each, taken from the official FTC Competition Manual: **Connect** (outreach and links to the engineering community and industry), **Inspire** (the top overall award), **Think** (the engineering portfolio), **Control** (control and software), **Innovate** (creative, robust robot design), **Motivate**.
- MATE ROV: one line on what it is. Wait for Q2 and Q3 before saying anything about the class or how qualification works.

### C6 — Present Crimson's results honestly *(credibility)*
The Crimson page and the home card put "**1st** Connect Award" next to speed numbers, so a reader takes it for a robot-performance result. An officer who clicks "Official results" will see the robot ranked **25 of 26** at the Premier Event and **17 of 30** at the national championship. Fix the framing before the officer finds it:
- `crimson/index.html`: in the tblock "Result" and the specs box, say "**Connect Award** (outreach award), New England Premier Event". Drop the bare "1st".
- `index.html`: on the Crimson card, replace the third spec ("1st / Connect Award") with "Premier Event / first team from Kazakhstan". On the home awards strip, label it "Connect Award (outreach)".
- On the Crimson page, add one honest sentence under Problem or Lesson. For example: Crimson was my first season as chief engineer; it reached a Premier Event, but it didn't win matches there, and what I learned fed into the next robots. Use the owner's own view if they give one. Do not invent a reason.

### C7 — Fix wording that can be checked
- "Kazakh team" → "team from Kazakhstan" in all three places: `index.html` (home awards strip), `crimson/index.html` ("What I did" list), `_cv/cv.html` (Bolt.m3 bullet). "Kazakh" names an ethnicity; the claim is about the country.
- Foxslide was **not a rookie team** in 2025–26 (rookie year 2024). Fix "a rookie team from another city" in `foxslide/index.html` and "this rookie team from another city" in `_cv/cv.html`. Use "a young team from Astana". Do **not** write "second-year" unless the owner confirms it, because Foxslide's 2024–25 season was its rookie year.
- Lepsi FEST is off-season. In `foxslide/index.html` season awards, write "Control Award and winning alliance, Burabay FIRST Regional; the same again at Lepsi FEST (off-season event)". In `about/index.html`, change "the Control Award twice" to "the Control Award (and again at an off-season event)".
- Bolt.m3's **Connect Award 2nd Place at the 2026 KZ Central Asia Championship** is missing. Add it to `about/index.html` (on the Innovate Award line, which already links the 2025 results) once Q4 confirms the owner's role that season.

### C8 — Spelling and small copy fixes
- "maths" → "math" in `index.html` (hero subtitle) and `about/index.html` (education), to match US spelling. Change C4 may rewrite this phrase anyway.
- `index.html` hero dimension line "3 robots · 2 competitions · 2024–2026" → "2024–present". The 2026–27 season is under way.
- `about/index.html`: "robotics took me away into engineering" is awkward English. Suggest "robotics pulled me into engineering", but show the owner first, because the paragraph is in their own words (see C12).
- `_cv/cv.html`, EverSafe bullet: "Worked mainly on the app, and helped with the bracelet, of a safety system…" is ungrammatical. Rewrite as: "Built most of the app, and helped with the bracelet, for a safety system that protects women from harassment and violence." Add the tech stack after Q17.
- `_cv/cv.html`, ROV bullet "Made the frame, thrusters, … work as one system" is vague. Write "Integrated the frame, eight thrusters, electronics enclosure (hydrostatically tested) and claw into one system." Expand after Q3 and Q7.
- Add `download="Zhanggir-Yerzhanuly-CV.pdf"` to every `cv.pdf` link (nav, hero, contact box, footer, on all six pages). Officers save dozens of files called `cv.pdf`. Use the spelling from Q1.
- Footer on all pages: add "Updated Dec 2026" (update the month on each later edit), so readers know the page is current.

### C13 — Reorder the home awards strip
For a Mechanical Engineering applicant, engineering results should come first. Order: **Playoffs at the FIRST Championship** → **Premier Event (first team from Kazakhstan)** → **MATE Worlds qualification** (after C2) → **440+ network** → **1st Jastar / EverSafe**. Keep the CV Awards list in the same order.

### C23 — CV: free up space (the page is full)
Every item in the CV "Awards" section is already said in an experience bullet. Keep the Awards section, because officers scan for it. Cut the repeated award wording from the bullets instead: "which won the Connect Award there"; "Won 1st place and 200,000 KZT…" (keep the prize amount in Awards); "The team qualified for the MATE ROV World Championship…". The space this frees is needed for C9 and C10.

### C24 — Fix CV dates against the site
- The site's "Now" line says you are mentoring Foxslide in 2026–27, but the CV ends Foxslide at "Jul 2026" and the coach role at "Aug 2026". After Q4 and Q5, either extend the dates to "present" or add a line for the 2026–27 mentoring.

---

## Part 3: Changes that need the owner's answers

- **C1 (Q1)**: Use the passport spelling of the name everywhere: `<title>`, h1, meta and OG tags in all six pages, the footer, `_cv/cv.html`, the `download=` filename, and the README. If the passport spelling differs from "Zhanggir", also regenerate `assets/img/og.jpg`. Tell the owner the LinkedIn URL and the email are theirs to change.
- **C2 (Q2, Q3)**: Use **one** ROV "first" claim, word for word, everywhere. Today the site says "Central Asia's first MATE ROV team" (index ×3, rov meta, about), "Kazakhstan's first MATE ROV team" (rov tblock), "Kazakhstan's first underwater robotics division" (rov) and "…team" (CV). Add the team name, the MATE class, the qualification year and an **evidence link** next to "Worlds". If the team did not attend, say so plainly, for example "Qualified for the 2026 MATE ROV World Championship; did not travel because …". An unexplained "qualified" invites the question "and then?". If there is no evidence link at all, soften the wording rather than drop the claim; the owner decides.
- **C3 (Q4, Q5)**: Stop double-counting Bolt.m3. If the owner never mentored Bolt.m3 as an outsider, change "4 FTC teams mentored" to "3" in the home stats, the Community stats, the Community "Teams I mentored" list and the CV, and present Bolt.m3 as their own team. Replace "all past the national level", which is ambiguous, with the exact result: "all reached a FIRST Premier Event or the FIRST Championship". Link the official results for Sirius and NERV, as is already done for the other teams. On the Foxslide page and the CV, make the two roles in 2025–26 match what Q4 says. A reader who knows FTC will ask how one student sat on two competing teams at the same events. Check FIRST's current team-membership rule in the Competition Manual, and word the role so it is accurate.
- **C4 (Q14)**: Replace "Kazakhstan's top olympiad school for physics and maths" (in `index.html` and `about/index.html`) with facts that can be checked, for example "a selective state school for physics and math; admission by competitive exam (about N applicants per place)". On the About page and the CV, add the city, and give the transcript name once in parentheses, for example "National School of Physics and Mathematics (NSPM, formerly RFMSh), Almaty". The school's report and transcript will arrive under the official name, and the officer must be able to match them.
- **C9 (Q11)**: CV and About, Education: under KBTU, add "Relevant coursework: …" (this semester's courses), the expected graduation year, and the GPA once grades are out. Do not show a GPA before there is one.
- **C10 (Q10)**: Add a "Tests" line to the CV Education section and to About: IELTS 7.5 (C1) with date and sub-scores if wanted, plus AP, SAT or UNT scores if the owner gives them. If no AP exam was taken, change "Java (AP Computer Science A)" to "Java" in the CV skills and on About.
- **C11 (Q12)**: If there are olympiad placings, add them to the CV Awards and the About awards. These matter for an NSPM graduate. If there are none, change "I was a computer science olympiad student" to something accurate such as "I trained for computer science olympiads".
- **C12 (Q13)**: Rewrite the About "why" paragraph only as the owner chooses. Add two or three sentences on **what they want to study and why**, tied to the projects: lightweight structures, power transmission, simulation. This is what links the portfolio to the degree.
- **C14 (Q4, Q9)**: Foxslide "What I did" is the vaguest section on the site ("Worked on the robot's CAD"). Replace it with the subsystems the owner designed, their share of the CAD, and the changes they proposed. Make the home card's role, the page's "My role" and the CV agree (today they say "CAD & engineering handbook", "CAD, engineering handbook & mentor" and "CAD & handbook engineer, mentor"). If the owner led Bolt.m3's Innovate-winning 2025–26 robot, consider a short section or a fourth card for it. That award is the most engineering-relevant award the owner was part of, and today it is hidden.
- **C15 (Q6)**: Next to each performance number, say how it was obtained, for example "measured from 240 fps video" or "estimated". If "9%" is an estimate, say so. A reader with an engineering background will doubt that switching from chains to belts saves 9% without a stated method. If a real Crimson speed was measured, add it next to the theoretical 2.19 m/s.
- **C16 (Q7, Q8)**: Add masses: a mass row in the Crimson revision cards, mass for Foxslide V2→V5, and the ROV's mass in air. Add one real analysis figure (the Fusion stress result: load case, what it showed, what changed). Put it on the page of the robot it belongs to. The README explains how to add images.
- **C17 (Q2, Q3, Q15)**: ROV page: add the team name, the MATE class, the year, an in-water photo or video, the mass, and what the hydrostatic test was (depth or pressure). Also say what "built by hand" covered: machining, wiring, sealing.
- **C18 (Q15)**: Add one or two photos of the owner at work: one on the home page (in the hero or the Teaching section) and one on Community. Give each `alt`, `width` and `height`, and keep it under about 1600 px (see README).
- **C19 (Q15)**: Link the evidence: the *Shabyttan* guides (Community and CV), the CAD course syllabus or a video (Community), the engineering portfolios (on each robot page, next to "From the notebook"), and a public CAD model.
- **C20 (Q16)**: Make the 440+ figure match the Telegram count (home ×2, Community ×2, CV, meta descriptions). Name the organization for "Lead robotics coach" in the CV and on Community; mention if it was paid work. Make the student-government "industry mentorship" line concrete.
- **C21 (Q17)**: EverSafe: add the tech stack and the app's main function, on Community and in the CV bullet. If the stack is a language not in the skills list, add it there too.
- **C22 (Q18)**: Add the second quote on About (section D, retitled "What people say") and replace one of the three uses of Dauren Talgatuly's quote. Today the same voice appears on Home, About and Community.

---

## Part 4: Checks before committing

```
# 1. No placeholders
grep -rn 'class="todo"' --include=*.html .

# 2. One name spelling everywhere (only the email may differ)
grep -rnoiE 'zhang+ir' --include=*.html . | awk -F: '{print $NF}' | sort | uniq -c

# 3. One ROV "first" claim, and no "Kazakh team"
grep -rnoE "Kazakh team|Kazakhstan's first [A-Za-z ]+|Central Asia's first [A-Za-z ]+|first (team )?from Central Asia" --include=*.html .

# 4. US spelling
grep -rnoiE '\b(maths|colour|organis|centre|programme)\b' --include=*.html .

# 5. The same numbers on site and CV (440+, team counts, dates)
grep -rnoE '[0-9]+\+? (students|FTC teams|teams)' --include=*.html .

# 6. CV still one page
node _cv/build.js && pdfinfo cv.pdf | grep Pages
```

Then take screenshots of every page at 1440 px and 390 px wide (Playwright is preinstalled) to check that nothing new breaks the layout. Update the README if files or folders changed. Write a commit message that lists what changed and which owner answers it depends on.

Ask the owner before merging to `main`. `main` is the live site.
