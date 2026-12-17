
export function play(m, onDone, level = 1) {
    const scenes = [
        {
            story: "You enter a dark mansion. A locked door blocks your way.",
            choices: ["Search the dusty table", "Touch the strange painting"],
            correct: 0,
            clue: "You found an old brass key!"
        },
        {
            story: "A ghost appears at the end of the corridor!",
            choices: ["Hide inside the wardrobe", "Walk towards the ghost"],
            correct: 0,
            clue: "You escaped the ghost!"
        },
        {
            story: "You discover a mysterious locked chest.",
            choices: ["Use the brass key", "Break the chest"],
            correct: 0,
            clue: "The chest contains a secret code!"
        },
        {
            story: "A strange symbol glows on the wall.",
            choices: ["Memorize the symbol", "Ignore the symbol"],
            correct: 0,
            clue: "You discovered a hidden clue!"
        },
        {
            story: "You hear footsteps approaching.",
            choices: ["Hide behind the curtains", "Shout loudly"],
            correct: 0,
            clue: "The footsteps disappear!"
        },
        {
            story: "A dark room has two possible exits.",
            choices: ["Follow the glowing green light", "Enter the dark tunnel"],
            correct: 0,
            clue: "You found the safe passage!"
        },
        {
            story: "A locked gate stands between you and freedom.",
            choices: ["Enter the code you discovered", "Pull the gate repeatedly"],
            correct: 0,
            clue: "The gate opens!"
        },
        {
            story: "The mansion's final ghost blocks the exit!",
            choices: ["Show the hidden symbol", "Run towards the ghost"],
            correct: 0,
            clue: "The ghost disappears!"
        }
    ];

    const count = Math.min(
        3 + Math.floor((level - 1) / 3),
        scenes.length
    );

    let step = 0;
    let lives = 3;
    let keys = 0;
    let finished = false;

    function draw() {
        if (finished) return;

        const scene = scenes[(step + level - 1) % scenes.length];

        m.innerHTML = `
            <div class="game-ui">
                <p>LEVEL ${level} • ROOM ${step + 1}/${count}</p>
                <h2>👻 HAUNTED ESCAPE</h2>

                <div class="big-number">🏚️</div>

                <p>❤️ Lives: ${"❤️".repeat(lives)}</p>
                <p>🔑 Clues found: ${keys}</p>

                <p>${scene.story}</p>

                ${scene.choices.map((choice, i) => `
                    <button class="game-btn" data-choice="${i}">
                        ${choice}
                    </button>
                `).join("")}

                <p id="message"></p>
            </div>
        `;

        m.querySelectorAll("button").forEach(button => {
            button.onclick = () => {
                if (finished) return;

                const choice = Number(button.dataset.choice);
                const message = m.querySelector("#message");

                if (choice === scene.correct) {
                    keys++;
                    message.textContent = "✅ " + scene.clue;
                } else {
                    lives--;
                    message.textContent = "👻 Wrong choice! You lost a life.";
                }

                m.querySelectorAll("button").forEach(b => {
                    b.disabled = true;
                });

                setTimeout(() => {
                    if (lives <= 0) {
                        finished = true;

                        m.innerHTML = `
                            <div class="game-ui">
                                <div class="big-number">💀</div>
                                <h2>ESCAPE FAILED!</h2>
                                <p>The ghost caught you!</p>
                                <p>Try Level ${level} again.</p>
                            </div>
                        `;

                        onDone(Math.round(keys / count * 100), false);
                        return;
                    }

                    step++;

                    if (step >= count) {
                        finished = true;

                        m.innerHTML = `
                            <div class="game-ui">
                                <div class="big-number">🏆</div>
                                <h2>YOU ESCAPED!</h2>
                                <p>Haunted mansion escaped successfully!</p>
                                <p>Clues found: ${keys}/${count}</p>
                            </div>
                        `;

                        onDone(Math.round(keys / count * 100), true);
                    } else {
                        draw();
                    }
                }, 900);
            };
        });
    }

    draw();
}
