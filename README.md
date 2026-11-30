BhashaSetu AI

A voice-first digital service assistant for people with limited digital literacy. Speak in Kannada, Hindi or Telugu, hear the details read back, and finish a bill payment alone in minutes.

Demo only. All data is mock. The app makes no real payments, sends no real SMS, and never asks for a PIN, OTP or password.

Theme: Everyday access for all. Starting region: Karnataka, India.

The problem

Many farmers, daily-wage workers and elderly people cannot use text-heavy apps. They depend on a relative, shopkeeper or agent to pay a bill, recharge a phone or check a due date. That costs travel and queueing time, means sharing account details with another person, and risks errors and missed payments.

The solution

BhashaSetu AI makes voice the main interface, not an add-on. The user picks a language, says what they need, speaks the account number digit by digit, hears it read back, hears the bill amount and due date, and confirms with a clear "yes". If voice fails for any reason, large buttons and a keypad take over.

Features
Three languages: Kannada (kn-IN), Hindi (hi-IN) and Telugu (te-IN), with mixed speech such as "electricity bill pay maadu" or "meri bijli ka bill bharna hai".
Spoken and written replies: every spoken line also appears as large text, with a Replay button.
Digit-by-digit account entry with read-back and correction. Understands digit words in English, Hindi, Kannada and Telugu, native-script numerals, and phrases like "double five" or "triple seven".
Safe confirmation: payment is simulated only after an explicit spoken "yes" or a tap on Confirm. Silence, unclear speech and unrelated speech never pay. Cancel always stops the transaction.
Simulated SMS receipt, clearly labelled "Simulated SMS – demo only, no message sent".
Voice commands at any step: "help", "repeat" and "start over" (also in Kannada, Hindi and Telugu).
Manual fallback everywhere: service buttons, a 0 to 9 keypad and Yes/No buttons. They are used automatically when voice is unavailable, the mic is denied, or a step fails twice.
Noise and silence handling: re-prompts after 6 seconds of silence and pauses safely after 15 seconds, with no transaction.
Accessibility: high contrast, text of 20px or more, large touch targets, a three-stage progress bar (Account, Confirm, Pay) and a Start over button on every screen.
Demo helpers: a demo-account button on the keypad and a list of recent demo payments (stored only in your browser).
Quick start
Option 1: Docker (recommended)

Requires Docker Desktop.

bash
docker compose up --build

Open http://localhost:3000. No .env file and no keys are needed. Stop with Ctrl+C, then docker compose down.

Option 2: Python (no Docker)
bash
cd public
python -m http.server 3000

Open http://localhost:3000. Always use localhost or HTTPS, because browsers block the microphone on plain http:// addresses.

Demo accounts

Pick the service first. Each account only works with its matching service.

Service	Account number	Provider	Amount	Due
Electricity bill	4529103	Demo Power Company	₹640	30 Nov
Water bill	1234567	Demo Water Board	₹210	2 Dec
Mobile recharge	7654321	Demo Mobile Recharge	₹299	1 Dec
How to test

Happy path (voice): tap ಕನ್ನಡ, say "electricity bill", say 4 5 2 9 1 0 3, say "yes" at the read-back, then "yes" at the bill. You see a green tick and the simulated SMS card.

Happy path (buttons only): language, then service, then keypad 4529103, then ✓, Yes, then Confirm.

Test	Expected result
Say "no" at the read-back	Asks for the account number again, without restarting the app
Enter a wrong account (for example 1111111)	"Account not found", then asks again
Say "no" or tap Cancel at the bill	Transaction cancelled, no receipt
Say something unrelated at the bill	No payment happens
Stay silent for 6 seconds	Prompts again
Stay silent for 15 seconds	Session pauses, no payment
Block the microphone	Banner appears and buttons take over
Open in Firefox or another browser without speech recognition	Banner says voice is unavailable, buttons work
Fail twice at one step	That step switches to buttons, with a "try again" option
Say "help", "repeat" or "start over"	Help is spoken, the last prompt repeats, or the app resets
Browser support
Best: Chrome or Edge on desktop or Android, using the browser's built-in Web Speech API.
Speech recognition and voice quality for Kannada, Hindi and Telugu depend on the browser, device and installed voices. If a language is not supported, the app shows a message and uses manual mode.
If speech output is unavailable, replies are shown as large text.
Project structure
bhashasetu/
├── docker-compose.yml   # one-command start, serves the app on port 3000
├── Dockerfile           # nginx:alpine serving ./public
├── .env.example         # placeholder only; the app needs no keys
├── README.md
└── public/
    ├── index.html       # page layout
    ├── style.css        # accessible, mobile-first styling
    └── app.js           # voice flow, language strings, mock data, fallbacks
Technology

Plain HTML, CSS and JavaScript. Browser Web Speech API for recognition and synthesis. nginx in Docker. No framework, no database, no backend and no external services, so there are no secret keys and the running cost is close to zero.

Configuration

None required. .env.example only documents a placeholder for a future speech or biller service. The app starts without a .env file.

Known limitations
Mock data only. There is no real biller connection, payment or SMS.
Browser speech recognition quality varies, especially for rural accents, dialects and noisy places. Read-back confirmation and manual controls reduce the risk, but cannot remove it.
Recent demo payments are stored in the browser's local storage and are not shared between devices.
Roadmap (finale)
Optional managed speech service behind the same interface if browser speech is weak or unavailable.
More languages and services, such as clinic booking and government scheme enquiries.
Accuracy dashboard for rural dialects.
Security review and official biller partnerships before any real payment integration.
