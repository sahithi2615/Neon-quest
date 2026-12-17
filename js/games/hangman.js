
export function play(m, onDone, level = 1) {
    const words = [
        ["CAT", "A small pet animal that says Meow."],
        ["MOON", "You can see this in the night sky."],
        ["STAR", "A tiny shining object in the night sky."],
        ["ROBOT", "A machine that can do tasks like humans."],
        ["GALAXY", "A huge group of stars in space."],
        ["PUZZLE", "A game that makes you think."],
        ["BROWSER", "Software used to open websites."],
        ["JAVASCRIPT", "A programming language used to make websites interactive."],
        ["KEYBOARD", "A device used to type letters."],
        ["DATABASE", "A place where information is stored."],
        ["ALGORITHM", "A step-by-step method to solve a problem."],
        ["FUNCTION", "A reusable block of code."],
        ["FRAMEWORK", "A collection of tools used to build software."],
        ["DEVELOPER", "A person who creates software."],
        ["PROCESSOR", "The brain of a computer."],
        ["ENCRYPTION", "The process of protecting information by changing it into a secret code."],
        ["PROGRAMMING", "The process of writing computer instructions."],
        ["ARTIFICIAL", "Something made by humans, not natural."],
        ["INFORMATION", "Useful facts and details about something."],
        ["CYBERSECURITY", "Protecting computers and data from online attacks."]
    ];

    const current = words[Math.max(0, Math.min(19, level - 1))];
    const w = current[0];
    const hint = current[1];

    let used = [];
    let wrong = 0;
    let done = false;
    let hintUsed = false;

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

                <button
                    class="game-btn"
                    id="hintBtn"
                    ${hintUsed || done ? "disabled" : ""}
                >
                    💡 ${hintUsed ? "Hint Used" : "Show Hint"}
                </button>

                ${hintUsed ? `
                    <p class="hint-text">💡 Hint: ${hint}</p>
                ` : ""}

                <p>Wrong guesses: ${wrong}/6</p>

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

        const hintBtn = m.querySelector("#hintBtn");

        hintBtn.onclick = () => {
            if (done || hintUsed) return;

            hintUsed = true;
            draw();
        };

        m.querySelectorAll("[data-c]").forEach(button => {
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
