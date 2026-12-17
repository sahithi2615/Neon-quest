
export function play(m, onDone, level = 1) {
    const icons = [
        "🌙", "🚀", "👾", "💎", "🔥", "🪐",
        "🎧", "⚡", "🌈", "🧿", "🦄", "☄️"
    ];

    const pairs = Math.min(
        4 + Math.floor((level - 1) / 3),
        12
    );

    const moveLimit = pairs * 3 + Math.floor(level / 2);

    const deck = [
        ...icons.slice(0, pairs),
        ...icons.slice(0, pairs)
    ].sort(() => Math.random() - 0.5);

    let open = [];
    let matched = 0;
    let moves = 0;
    let lock = false;
    let finished = false;

    m.innerHTML = `
        <div class="game-ui">
            <p>LEVEL ${level}</p>
            <h2>MEMORY MATRIX</h2>
            <p>Match ${pairs} pairs.</p>
            <p>
                Moves:
                <b id="moves">0</b> / ${moveLimit}
            </p>

            <div class="memory-grid">
                ${deck.map((x, i) => `
                    <button class="memory-cell" data-i="${i}">
                        ?
                    </button>
                `).join("")}
            </div>
        </div>
    `;

    function finish(passed) {
        if (finished) return;

        finished = true;
        lock = true;

        const percentage = passed
            ? Math.max(60, Math.round(100 - (moves / moveLimit) * 40))
            : 0;

        m.innerHTML = `
            <div class="game-ui">
                <h2>${passed ? "🎉 LEVEL PASSED!" : "❌ LEVEL FAILED!"}</h2>
                <div class="big-number">
                    ${matched}/${pairs}
                </div>
                <p>Moves used: ${moves}/${moveLimit}</p>
                <p>${passed
                    ? "Amazing memory! Next level unlocked."
                    : "Move limit exceeded. Try again!"
                }</p>
            </div>
        `;

        onDone(percentage, passed);
    }

    m.querySelectorAll(".memory-cell").forEach(button => {
        button.onclick = () => {
            if (
                lock ||
                finished ||
                button.classList.contains("revealed") ||
                button.dataset.done
            ) {
                return;
            }

            button.textContent = deck[Number(button.dataset.i)];
            button.classList.add("revealed");

            open.push(button);

            if (open.length === 2) {
                moves++;

                m.querySelector("#moves").textContent = moves;

                if (open[0].textContent === open[1].textContent) {
                    open.forEach(card => {
                        card.dataset.done = "1";
                    });

                    matched++;
                    open = [];

                    if (matched === pairs) {
                        finish(true);
                    }
                } else {
                    lock = true;

                    const wrongCards = [...open];

                    setTimeout(() => {
                        wrongCards.forEach(card => {
                            card.textContent = "?";
                            card.classList.remove("revealed");
                        });

                        open = [];
                        lock = false;

                        if (moves >= moveLimit) {
                            finish(false);
                        }
                    }, 650);
                }

                if (moves >= moveLimit && matched < pairs) {
                    if (open.length === 0 && !lock) {
                        finish(false);
                    }
                }
            }
        };
    });
}
