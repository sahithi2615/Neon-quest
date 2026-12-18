
export function play(m, onDone, level = 1) {
    const max = 20 + level * 5;

    const attempts = Math.max(
        3,
        7 - Math.floor(level / 4)
    );

    const secret = 1 + Math.floor(Math.random() * max);

    let tries = 0;
    let finished = false;

    m.innerHTML = `
        <div class="game-ui">
            <p>LEVEL ${level}</p>
            <h2>GUESS THE NUMBER</h2>

            <p>
                Find the secret number between 1 and ${max}.
            </p>

            <input
                class="game-input"
                id="guess"
                type="number"
                min="1"
                max="${max}"
                placeholder="Your guess"
            >

            <br>

            <button class="game-btn" id="go">
                CHECK GUESS
            </button>

            <p id="hint">
                You have ${attempts} attempts.
            </p>
        </div>
    `;

    function finish(passed) {
        if (finished) return;

        finished = true;

        if (passed) {
            m.innerHTML = `
                <div class="game-ui">
                    <h2>🎉 LEVEL PASSED!</h2>
                    <div class="big-number">${secret}</div>
                    <p>You cracked the secret number!</p>
                    <p>Attempts used: ${tries}/${attempts}</p>
                </div>
            `;

            const score = Math.max(60, 150 - tries * 12);

            onDone(score, true);
        } else {
            m.innerHTML = `
                <div class="game-ui">
                    <h2>❌ LEVEL FAILED!</h2>
                    <div class="big-number">${secret}</div>
                    <p>The correct number was ${secret}.</p>
                    <p>You used all ${attempts} attempts.</p>
                    <p>Try again to unlock the next level!</p>
                </div>
            `;

            onDone(0, false);
        }
    }

    // COMMON SUBMIT FUNCTION
    function checkGuess() {
        if (finished) return;

        const input = m.querySelector("#guess");
        const n = Number(input.value);

        if (
            input.value.trim() === "" ||
            !Number.isInteger(n) ||
            n < 1 ||
            n > max
        ) {
            alert(`Enter a whole number between 1 and ${max}.`);
            input.focus();
            return;
        }

        tries++;
        input.value = "";

        if (n === secret) {
            finish(true);
        } else if (tries >= attempts) {
            finish(false);
        } else {
            m.querySelector("#hint").textContent =
                n < secret
                    ? `Go higher! ${attempts - tries} attempts left.`
                    : `Go lower! ${attempts - tries} attempts left.`;

            input.focus();
        }
    }

    // BUTTON CLICK
    m.querySelector("#go").onclick = checkGuess;

    // ENTER KEY SUBMISSION
    m.querySelector("#guess").addEventListener("keydown", event => {
        if (event.key === "Enter") {
            event.preventDefault();
            checkGuess();
        }
    });
}
