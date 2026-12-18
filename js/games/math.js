
export function play(m, onDone, level = 1) {
    let i = 0;
    let score = 0;
    let a, b, op, ans;

    const total = 6 + Math.floor((level - 1) / 2);

    function next() {
        if (i === total) {
            const percentage = Math.round(
                (score / total) * 100
            );

            const passed = percentage >= 60;

            m.innerHTML = `
                <div class="game-ui">
                    <h2>${passed ? "🎉 LEVEL PASSED!" : "❌ LEVEL FAILED!"}</h2>
                    <div class="big-number">${score}/${total}</div>
                    <p>Score: ${percentage}%</p>
                    <p>${passed
                        ? "Great job! Next level unlocked."
                        : "You need 60% to pass. Try again!"
                    }</p>
                </div>
            `;

            onDone(percentage, passed);
            return;
        }

        const range = 10 + level * 4;

        a = 1 + Math.floor(Math.random() * range);
        b = 1 + Math.floor(
            Math.random() * Math.min(range, 10 + level)
        );

        const ops = level < 5
            ? ["+", "×"]
            : level < 10
                ? ["+", "×", "−"]
                : ["+", "×", "−", "÷"];

        op = ops[Math.floor(Math.random() * ops.length)];

        if (op === "÷") {
            b = 1 + Math.floor(Math.random() * 9);
            a = b * (1 + Math.floor(Math.random() * 10));
        }

        ans = op === "+"
            ? a + b
            : op === "×"
                ? a * b
                : op === "−"
                    ? a - b
                    : a / b;

        m.innerHTML = `
            <div class="game-ui">
                <p>LEVEL ${level} • QUESTION ${i + 1}/${total}</p>

                <div class="big-number">${a} ${op} ${b}</div>

                <input
                    id="ans"
                    class="game-input"
                    type="number"
                    placeholder="Enter your answer"
                >

                <br>

                <button id="go" class="game-btn">
                    SUBMIT
                </button>
            </div>
        `;

        // COMMON SUBMIT FUNCTION
        function submitAnswer() {
            const input = m.querySelector("#ans");

            if (!input || input.disabled) return;

            const answer = input.value;

            if (answer.trim() === "") {
                alert("Please enter your answer!");
                input.focus();
                return;
            }

            // Prevent duplicate submission
            input.disabled = true;
            m.querySelector("#go").disabled = true;

            if (Number(answer) === ans) {
                score++;
            }

            i++;
            next();
        }

        // SUBMIT BUTTON
        m.querySelector("#go").onclick = submitAnswer;

        // ENTER KEY SUBMISSION
        m.querySelector("#ans").addEventListener("keydown", event => {
            if (event.key === "Enter") {
                event.preventDefault();
                submitAnswer();
            }
        });
    }

    next();
}
