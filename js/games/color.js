
export function play(m, onDone, level = 1) {
    const colors = [
        ["RED", "#ff4545"],
        ["BLUE", "#398bff"],
        ["GREEN", "#35e28a"],
        ["YELLOW", "#ffe45c"],
        ["PURPLE", "#bd70ff"],
        ["ORANGE", "#ff9c45"]
    ];

    let i = 0;
    let score = 0;

    const total = 5 + (level - 1);

    const available = colors.slice(
        0,
        Math.min(colors.length, 3 + Math.floor(level / 4))
    );

    let target;
    let finished = false;

    function next() {
        if (i === total) {
            finished = true;

            const percentage = Math.round(
                (score / total) * 100
            );

            const passed = percentage >= 60;

            m.innerHTML = `
                <div class="game-ui">
                    <h2>${passed ? "🎉 REFLEX PASSED!" : "❌ REFLEX FAILED!"}</h2>
                    <div class="big-number">${score}/${total}</div>
                    <p>Accuracy: ${percentage}%</p>
                    <p>${passed
                        ? "Great reflexes! Next level unlocked."
                        : "You need 60% accuracy. Try again!"
                    }</p>
                </div>
            `;

            onDone(percentage, passed);
            return;
        }

        target = available[
            Math.floor(Math.random() * available.length)
        ];

        m.innerHTML = `
            <div class="game-ui">
                <p>LEVEL ${level} • ROUND ${i + 1}/${total}</p>
                <h2>TAP THE COLOR</h2>

                <div class="big-number" style="color:${target[1]}">
                    ${target[0]}
                </div>

                ${available.map(c => `
                    <button
                        class="game-btn"
                        data-c="${c[0]}"
                        style="border-color:${c[1]}"
                    >
                        ${c[0]}
                    </button>
                `).join("")}
            </div>
        `;

        m.querySelectorAll("button").forEach(button => {
            button.onclick = () => {
                if (finished) return;

                if (button.dataset.c === target[0]) {
                    score++;
                }

                i++;
                next();
            };
        });
    }

    next();
}
