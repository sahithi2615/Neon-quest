
export function play(m, onDone, level = 1) {
    const phrases = [
        "NEON QUEST PLAY BEYOND REALITY",
        "PRACTICE MAKES PROGRESS EVERY DAY",
        "THINK FAST AND PLAY SMART",
        "MEMORY AND FOCUS BUILD STRONG MINDS",
        "WELCOME TO THE WORLD OF INTERACTIVE GAMES",
        "A GOOD PROGRAMMER SOLVES PROBLEMS STEP BY STEP",
        "CREATIVITY AND LOGIC WORK TOGETHER IN SOFTWARE",
        "CONSISTENT PRACTICE IMPROVES SPEED AND ACCURACY",
        "COMPUTER SCIENCE CONNECTS IDEAS WITH INNOVATION",
        "BUILD TEST DEBUG AND IMPROVE YOUR APPLICATION",
        "LEARNING NEW TECHNOLOGIES OPENS MANY OPPORTUNITIES",
        "A CLEAR ALGORITHM MAKES COMPLEX TASKS EASIER",
        "SECURE SYSTEMS PROTECT DATA AND USER PRIVACY",
        "JAVASCRIPT MAKES WEB PAGES INTERACTIVE",
        "KEEP CALM FOCUS CAREFULLY AND COMPLETE THE CHALLENGE",
        "GOOD DESIGN MAKES DIGITAL EXPERIENCES SIMPLE",
        "TEAMWORK AND CURIOSITY HELP GREAT IDEAS GROW",
        "ACCURACY IS JUST AS IMPORTANT AS TYPING SPEED",
        "EVERY CHALLENGE IS A CHANCE TO LEARN SOMETHING",
        "YOU HAVE COMPLETED ALL TWENTY TYPING LEVELS"
    ];

    const phrase = phrases[Math.min(level - 1, phrases.length - 1)];

    const start = Date.now();
    let finished = false;

    m.innerHTML = `
        <div class="game-ui">
            <p>LEVEL ${level}</p>
            <h2>TYPING DASH</h2>
            <p>Type this phrase exactly:</p>

            <div class="big-number" style="font-size:22px">
                ${phrase}
            </div>

            <input
                id="typed"
                class="game-input"
                placeholder="Start typing"
                autocomplete="off"
            >

            <br>

            <button id="go" class="game-btn">
                FINISH
            </button>

            <p id="hint"></p>
        </div>
    `;

    // COMMON SUBMIT FUNCTION
    function finishTyping() {
        if (finished) return;

        const input = m.querySelector("#typed");
        const typed = input.value.trim();
        const hint = m.querySelector("#hint");

        if (typed !== phrase) {
            hint.textContent = "❌ Phrase does not match. Try again!";
            input.focus();
            return;
        }

        finished = true;

        const sec = (Date.now() - start) / 1000;

        const score = Math.max(
            60,
            Math.round(100 - sec)
        );

        hint.textContent =
            `🎉 Completed in ${sec.toFixed(1)} seconds!`;

        input.disabled = true;
        m.querySelector("#go").disabled = true;

        onDone(score, true);
    }

    // FINISH BUTTON
    m.querySelector("#go").onclick = finishTyping;

    // ENTER KEY SUBMISSION
    m.querySelector("#typed").addEventListener("keydown", event => {
        if (event.key === "Enter") {
            event.preventDefault();
            finishTyping();
        }
    });
}
