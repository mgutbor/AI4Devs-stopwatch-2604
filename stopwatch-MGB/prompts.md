# Prompts y Chatbot Utilizado

## Chatbot

- Chatbot utilizado: ChatGPT (OpenAI)

- Modelo: GPT-5.3

---

## Prompt 1

You are a senior frontend developer specialized in vanilla JavaScript, HTML and CSS.

Your task is to build a web app that replicates the behavior and visual style of the website https://www.online-stopwatch.com/ .

Reference image:
- Use the uploaded screenshot (img002.png) as visual inspiration.
- The UI should resemble the reference:
  - The initial page is a 50%/50% with two big buttons:
    - Left: Stopwatch
    - Right: Countdown
    - Large centered arrows/icons
    - If you click on stopwatch button the stopwatch page appears and if you click on countdown button the countdown page appear
  - Clean layout with large typography
  - Responsive design
  - Simple modern styling inspired by the reference site

Technical requirements:
1. Use ONLY:
   - HTML
   - CSS
   - Vanilla JavaScript
2. Do NOT use frameworks or external libraries.
3. Keep the code modular, clean and readable.
4. Include comments explaining the main logic.

Features required:

## Stopwatch
- Start (should convert on pause and continue)
- Clear (stop and reset)
- Back (return to initial screen)
- Display:
  - Minutes
  - Seconds
  - Milliseconds
  - Microseconds
- Smooth real-time update

## Countdown
- User can configure:
  - Minutes
  - Seconds
  - Milliseconds
  - Microseconds
- Start (should convert on pause and continue)
- Clear (stop and reset)
- Back (return to initial screen)
- Countdown reaches zero correctly
- Visual indication when finished

## Global
- Stopwatch & Countdown time should be reflected on page title, and should stop/start when user interacts with the buttons

UI requirements:
- Two-column layout similar to the reference image
- Extra large buttons and centered controls
- Button colors and icons:
  - Start: green
  - Pause: green
  - Continue: blue
  - Clear: Red
  - Back: grey with an left arrow on the left of the text
- Stopwatch section with green accent
- Countdown section with red accent
- Responsive behavior on mobile/tablet
- Modern hover and active states

Code structure:
- Keep JavaScript logic separated and organized
- Avoid duplicated logic
- Use semantic HTML

Before writing code:

1. Analyze the reference layout.
2. Plan the component structure.
3. Describe the application state management briefly.
4. Then generate the final implementation.

When generating JavaScript:

- Prevent duplicated intervals.
- Use Date.now() or timestamps for accurate timing.
- Keep stopwatch and countdown independent.
- Ensure pause/resume preserves elapsed time correctly.

When generating CSS:

- Use CSS variables for colors.
- Use flexbox or grid.
- Add smooth transitions.
- Ensure accessibility contrast.

Output order:

1. Architecture explanation
2. index.html
3. style.css
4. script.js

***

Deliverables:
1. Complete index.html
2. Complete style.css
3. Complete script.js

Additionally:
- Explain briefly how the timer logic works.
- Explain how you handled interval cleanup and synchronization.
- Ensure there are no memory leaks caused by multiple intervals.

Important:
Return ONLY the final code blocks and explanations.
Do not omit any file content.
