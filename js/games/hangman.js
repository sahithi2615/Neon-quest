
export function play(m, onDone, level = 1) {
    const words = [
        "CAT", "MOON", "STAR", "ROBOT", "GALAXY",
        "PUZZLE", "BROWSER", "JAVASCRIPT", "KEYBOARD",
        "DATABASE", "ALGORITHM", "FUNCTION", "FRAMEWORK",
        "DEVELOPER", "PROCESSOR", "ENCRYPTION",
        "PROGRAMMING", "ARTIFICIAL", "INFORMATION",
        "CYBERSECURITY"
    ];

    const w = words[Math.min(level - 1, words.length - 1)];

    let used = [];
    let wrong = 0;
    let done = false;

    function finish(win) {
        if (done) return;

        done = true;
        draw();

        m.querySelector(".game-ui").insertAdjacentHTML(
            "beforeend",
            `
                <h2>${win ? "🎉 LEVEL PASSED!" : "❌ LEVEL FAILED!"}</h2>
                <p>${win ? "You guessed the word!" : "Correct word: " + w}</p>
                <p>${win ? "Excellent work!" : "Try again to unlock the next level."}</p>
            `
        );

        onDone(win ? 100 : 0, win);
    }

    function draw() {
        m.innerHTML = `
            <div class="game-ui">
                <p>LEVEL ${level}</p>
                <h2>HANGMAN</h2>

                <div class="big-number">
                    ${"♥".repeat(6 - wrong)}${"♡".repeat(wrong)}
                </div>

                <p>
                    ${w.split("").map(c =>
                        used.includes(c) ? c : "_"
                    ).join(" ")}
                </p>

                <div>
                    ${"ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map(c => `
                        <button
                            class="game-btn"
                            data-c="${c}"
                            ${used.includes(c) || done ? "disabled" : ""}
                        >
                            ${c}
                        </button>
                    `).join("")}
                </div>
            </div>
        `;

        m.querySelectorAll("button").forEach(button => {
            button.onclick = () => {
                if (done) return;

                const c = button.dataset.c;

                used.push(c);

                if (!w.includes(c)) {
                    wrong++;
                }

                const win = w.split("").every(
                    letter => used.includes(letter)
                );

                if (win) {
                    finish(true);
                } else if (wrong >= 6) {
                    finish(false);
                } else {
                    draw();
                }
            };
        });
    }

    draw();
}
