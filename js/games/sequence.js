
export function play(m, onDone, level = 1) {
    const len = Math.min(
        4 + Math.floor(level / 2),
        13
    );

    const seq = Array.from(
        { length: len },
        () => 1 + Math.floor(Math.random() * 9)
    );

    let finished = false;

    m.innerHTML = `
        <div class="game-ui">
            <p>LEVEL ${level}</p>
            <h2>SEQUENCE RECALL</h2>
            <p>Memorize this ${len}-number sequence:</p>

            <div id="seq" class="big-number">
                ${seq.join(" · ")}
            </div>

            <p id="status">
                Remember it before it disappears…
            </p>
        </div>
    `;

    const displayTime = Math.max(
        1100,
        2800 - level * 65
    );

    setTimeout(() => {
        if (!m.isConnected || finished) return;

        m.querySelector("#seq").textContent =
            Array(len).fill("?").join(" · ");

        m.querySelector("#status").textContent =
            "Enter the numbers in the correct order.";

        m.insertAdjacentHTML("beforeend", `
            <input
                id="answer"
                class="game-input"
                type="text"
                inputmode="numeric"
                placeholder="Enter ${len} digits"
                maxlength="${len}"
            >
            <br>
            <button id="go" class="game-btn">
                CHECK ANSWER
            </button>
        `);

        m.querySelector("#go").onclick = () => {
            if (finished) return;

            const answer = m.querySelector("#answer")
                .value.replace(/\D/g, "");

            if (answer.length !== len) {
                alert(`Please enter all ${len} digits.`);
                return;
            }

            finished = true;

            const passed = answer === seq.join("");

            if (passed) {
                m.querySelector("#status").textContent =
                    "🎉 Perfect memory! Level passed!";

                m.querySelector("#seq").textContent =
                    seq.join(" · ");

                onDone(100, true);
            } else {
                m.querySelector("#status").textContent =
                    "❌ Wrong sequence! Try again.";

                m.querySelector("#seq").textContent =
                    seq.join(" · ");

                onDone(0, false);
            }
        };
    }, displayTime);
}
