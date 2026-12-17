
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

    m.querySelector("#check").onclick = () => {
        if (finished) return;

        const answer = m.querySelector("#ans")
            .value.trim().toUpperCase();

        const hint = m.querySelector("#hint");

        if (answer !== w) {
            hint.textContent = "❌ Not quite. Try again!";
            return;
        }

        finished = true;

        hint.textContent = "🎉 Correct word! Level passed!";

        onDone(100, true);
    };
}
