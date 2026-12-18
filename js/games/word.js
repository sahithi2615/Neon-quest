
export function play(m, onDone, level = 1) {
    const words = [
        "PLANET", "PUZZLE", "GALAXY", "ROCKET",
        "MEMORY", "JAVASCRIPT", "KEYBOARD", "DATABASE",
        "FUNCTION", "ALGORITHM", "VARIABLE", "NETWORK",
        "COMPILER", "FRAMEWORK", "DEVELOPER", "ENCRYPTION",
        "PROCESSOR", "INTERNET", "INHERITANCE", "PROGRAMMING"
    ];

    const w = words[Math.min(19, level - 1)];

    let scr;

    do {
        scr = w.split("")
            .sort(() => Math.random() - 0.5)
            .join("");
    } while (scr === w && w.length > 1);

    let finished = false;

    m.innerHTML = `
        <div class="game-ui">
            <p>LEVEL ${level}</p>
            <h2>WORD SCRAMBLE</h2>

            <div class="big-number">${scr}</div>

            <p>Unscramble the hidden word.</p>

            <input
                id="ans"
                class="game-input"
                placeholder="Your answer"
                autocomplete="off"
            >

            <br>

            <button id="check" class="game-btn">
                SUBMIT
            </button>

            <p id="hint"></p>
        </div>
    `;

    // COMMON SUBMIT FUNCTION
    function checkAnswer() {
        if (finished) return;

        const input = m.querySelector("#ans");

        const answer = input.value.trim().toUpperCase();

        const hint = m.querySelector("#hint");

        if (answer === "") {
            hint.textContent = "⚠️ Please enter your answer!";
            input.focus();
            return;
        }

        if (answer !== w) {
            hint.textContent = "❌ Not quite. Try again!";
            input.value = "";
            input.focus();
            return;
        }

        finished = true;

        hint.textContent = "🎉 Correct word! Level passed!";

        onDone(100, true);
    }

    // SUBMIT BUTTON CLICK
    m.querySelector("#check").onclick = checkAnswer;

    // ENTER KEY SUBMISSION
    m.querySelector("#ans").addEventListener("keydown", event => {
        if (event.key === "Enter") {
            event.preventDefault();
            checkAnswer();
        }
    });
}
