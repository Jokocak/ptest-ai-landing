# ptest concierge MVP design

Dec 11, 2026 · @James

## Summary

ptest turns a studio's own playtest into a one-page report: players record a session from a browser link, and the studio gets themes across all sessions with timestamps into the videos, within 24 hours.

- **Customer:** small funded studios that already have players (a Discord, Steam Playtest signups) and find PlaytestCloud-style tools too expensive.
- **Position:** bring your own players. ptest does not find testers or pay them.
- **Concierge MVP:** the recorder and upload are built; the analysis is run by hand and the report is sent by the founder.
- **What it proves:** whether studios pay. Offer 5 free pilots, then quote $149 per month. Fewer than 2 paid conversions out of 10 pilots means stop.
- **Build budget:** 3 to 4 days, one developer, infrastructure under $200 per month.

## Features

The MVP has three users: the studio, the tester and the operator (the founder, who runs the analysis by hand).

| Feature | Who uses it | What it does |
| --- | --- | --- |
| Study link | Studio | One shareable link per playtest. The studio posts it to its own players. |
| Consent screen | Tester | Explains that screen and voice are recorded and who sees them. Recording starts only after the tester agrees. |
| Browser recorder | Tester | Records screen and microphone in a desktop browser. No install, no account, no SDK in the game. |
| Think-aloud prompt | Tester | Asks the tester to say what they are thinking while they play. |
| Automatic upload | Tester | Video uploads in chunks during the session, so a closed tab loses little. |
| Post-session survey | Tester | A short Tally form opened when recording stops. Each response carries the session id, so it can be matched to its recording. |
| Session markers | Studio | Timestamped moments tagged confusion, frustration, delight or quit, with a one-line note each. |
| Cross-session themes | Studio | Patterns that show up across testers, each backed by the sessions and timestamps that support it. |
| Report page | Studio | One page: themes at the top, then each session's video with clickable markers and survey answers. Opened by a private link. |
| Survey answers in the report | Studio | Each session shows the tester's survey answers beside its video and markers. A summary of the ratings sits with the themes, and the answers feed the theme analysis. |
| 24-hour turnaround | Studio | The operator sends the report within a day of the last session. |
| Non-English commentary | Tester, studio | Testers may speak any language on a short supported list of major languages, starting with Spanish, Portuguese, French, German and Japanese. The report is written in English, and every quote appears in the original language with its English translation beside it, so a studio or tester can spot a bad transcription. |

## Out of scope

These are left out until a studio pays.

- Studio logins, team seats and billing. Payment is a Stripe link.
- A studio dashboard for creating studies. The operator creates them.
- Tester recruitment, tester accounts and tester payouts.
- Mobile and console recording. Browser capture is desktop only.
- Clip export and highlight-reel video files. The report links to timestamps instead.
- An in-product survey builder.
- Automatic analysis on upload. The operator triggers it.

## Technology choices

Every component is either already in use for ptest or a pay-per-use service, so idle cost stays near zero.

| Layer | Choice | Why |
| --- | --- | --- |
| Recorder and report pages | React and TypeScript, served from Cloudflare Pages | Static pages; no server needed to deliver them. |
| Screen and voice capture | Browser `getDisplayMedia`, `getUserMedia` and `MediaRecorder`, WebM output | Built into desktop Chrome, Edge and Firefox. Nothing to install. |
| API | Go, one binary, on the Oracle Cloud free-tier box | Small HTTP service: creates sessions and signs upload URLs. |
| Database | Neon Postgres, existing dev, uat and prod branches | Already set up for ptest. |
| Video storage | Cloudflare R2, private bucket, presigned multipart upload | No egress fees. Video goes browser to R2 and never passes through the API. |
| Audio extraction | ffmpeg, called from Go as a command | Standard tool; pulls a small audio file out of each video. |
| Transcription | Hosted speech-to-text API with timestamps | Pennies per session at pilot volume; no model to run. It detects the spoken language automatically, and the LLM reads the transcript in that language directly, so there is no separate translation step. whisper.cpp on the Oracle box is the fallback if volume grows. |
| Markers and themes | Hosted LLM API, two prompts kept in text files | Prompts change often during pilots; text files avoid a recompile. |
| Survey | Tally form, linked from the recorder's finish screen | No survey builder to write. The session id is passed as a hidden field; responses are exported from Tally and loaded when the analysis runs. |
| Payment | Stripe payment link | No billing code. |

The analysis runs as a Go command-line tool (`ptest-analyze <study>`) that the operator starts by hand. It reuses the API's database and R2 code.

### Capture limits

- Desktop browsers only. Phones cannot share their screen from a web page.
- Game audio is captured reliably only on Windows with Chrome or Edge when the tester shares the entire screen with system audio. The microphone is always captured.
- A player who says nothing gives the analysis little to work with, so the recorder shows a think-aloud reminder. It also asks testers to wear headphones, because game audio picked up by the microphone lowers transcription accuracy in every language.

## Data model

Six tables cover the MVP. Video and audio live in R2; Postgres holds only keys and text.

| Table | Key columns | Notes |
| --- | --- | --- |
| `studio` | id, name, contact\_email | Created by the operator. |
| `study` | id, studio\_id, game\_name, link\_token, survey\_url, report\_token, status | `link_token` is the tester link; `report_token` is the private report link. Status: open, analysing, delivered. |
| `session` | id, study\_id, tester\_label, consent\_at, started\_at, ended\_at, video\_key, upload\_id, status, transcript | One row per tester run. `tester_label` is a nickname the tester types; no account. Status: recording, uploaded, analysed, failed. |
| `survey_response` | id, session\_id, answers, submitted\_at | `answers` is JSON of question and answer pairs. Loaded from the Tally export and matched by the session id hidden field. |
| `marker` | id, session\_id, at\_seconds, kind, note, quote, quote\_en | Kind: confusion, frustration, delight, quit. The quote is stored in the language spoken; quote\_en holds its English translation. |
| `theme` | id, study\_id, title, summary, evidence | `evidence` is a JSON list of marker ids and survey response ids, so every theme links to its support. |

## Primary flows

The primary use case has two halves: a tester records a session, then the operator turns the sessions into a report.

### Recording a session

&#91;embedded content: recording flow · tester session from link to upload\]

The API only creates the session and signs upload URLs. Video chunks go from the browser to R2 every few seconds, so the API box carries no video traffic and a closed tab loses only the last chunk.

### Analysing a study and delivering the report

&#91;embedded content: analysis flow · operator run from videos to report\]

The tool first loads the survey export from Tally and matches each answer to its session. Each session is then transcribed and marked on its own; one more prompt then reads every session's markers and survey answers and writes the themes. The operator checks the report and emails the private link to the studio. The report page loads themes and markers from the API and plays video from R2 through short-lived signed URLs.

## Cost guardrails

Video storage and AI processing are the only costs that scale, and both are capped per session. Figures are approximate and from memory, not checked against current price lists.

| Guardrail | Setting | Effect |
| --- | --- | --- |
| Resolution and frame rate | 720p, 15 fps | Enough to read UI and follow play. |
| Video bitrate | About 1 Mbps | Roughly 0.5 GB per recorded hour. |
| Session length | 60 minutes, then recording stops | Bounds storage and transcription per session. |
| Raw video retention | Deleted 30 days after the report is delivered | Storage does not grow month over month. |
| Playback | Direct from R2 with short-lived signed URLs | No streaming from the API box. |
| Sessions per pilot | 10 | Caps AI spend per free pilot. |

At pilot scale (5 studios, 10 one-hour sessions each) that is about 25 GB in R2, under $1 per month, plus roughly $20 of transcription and a few dollars of LLM calls in total. The API box and database stay on free tiers.

## Risks and open questions

| Risk | Why it matters | Mitigation |
| --- | --- | --- |
| Playcocola already offers browser recording with AI summaries, cheaply | A recorder alone is not a reason to switch | Lead with cross-session themes, non-English commentary and flat team pricing. Run one study through Playcocola before building. |
| Antidote has a bring-your-own-players plan near the planned price | Direct price comparison | Compete on no install: a link, not an app. |
| Indie studios take the free pilot and do not pay | Muddies the 2-of-10 signal | Pick pilot studios with a team, a publisher or funding. |
| Marker quality is poor on quiet sessions | The report is the product | Think-aloud reminder; operator reviews every report before sending. |
| Browser capture drops frames on low-end PCs | Tester's game runs worse while recording | 15 fps cap; tell studios in the pilot brief. |
| Recording voice and screen is personal data | Consent and deletion obligations | Consent screen, 30-day deletion, private report links. |
| Transcription is weaker for less common languages, slang and mixed-language speech, and the operator cannot check a language they do not read | A wrong quote in a report costs the studio's trust | Promise only the supported list, not any language. Show each original quote beside its translation. Run one non-English recording through the whole pipeline during the build, before offering the feature to a pilot studio. |

Open questions:

- [ ] Which transcription and LLM providers to use for the pilot?
- [ ] Does the report need a downloadable version for publishers, or is a link enough?
- [ ] Is $149 per month the right first quote, or should the pilot test two prices?
- [ ] Should testers be able to pause recording mid-session?
