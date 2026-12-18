
export function play(m, onDone, level = 1) {
    const totalRounds = 5;
    const passingScore = 200;

    let round = 0;
    let totalScore = 0;
    let reactionTimer = null;
    let timeoutTimer = null;
    let startTime = 0;
    let waiting = false;
    let finished = false;

    function showScreen(content) {
        m.innerHTML = `
            <div class="game-ui">
                ${content}
            </div>
        `;
    }

    function nextRound() {
        if (finished) return;

        if (round >= totalRounds) {
            finished = true;

            const average = Math.round(totalScore / totalRounds);
            const passed = totalScore >= passingScore;

            showScreen(`
                <div class="big-number">
                    ${passed ? "🏆" : "❌"}
                </div>

                <h2>
                    ${passed ? "LEVEL PASSED!" : "LEVEL FAILED!"}
                </h2>

                <p>Level ${level} completed!</p>

                <h2>${totalScore} / 500 POINTS</h2>

                <p>Average score: ${average} / 100</p>

                <p>Minimum passing score: ${passingScore}</p>

                <p>
                    ${passed
                        ? "🎉 Great reflexes! Next level unlocked."
                        : "You need at least 200 points. Try again!"
                    }
                </p>
            `);

            onDone(totalScore, passed);
            return;
        }

        round++;
        waiting = false;

        showScreen(`
            <p>LEVEL ${level} • ROUND ${round}/${totalRounds}</p>

            <h2>REACTION RACER</h2>

            <div class="big-number">🏎️</div>

            <p>Wait for the GREEN signal...</p>

            <button id="raceBtn" class="game-btn">
                WAIT...
            </button>

            <p id="raceMessage">
                Don't click too early!
            </p>

            <p>Press ENTER or click the button!</p>
        `);

        const button = m.querySelector("#raceBtn");

        button.style.background = "#ff4545";
        button.style.color = "white";

        function react() {
            if (finished || button.disabled) return;

            if (!waiting) {
                clearTimeout(reactionTimer);

                button.disabled = true;

                m.querySelector("#raceMessage").textContent =
                    "❌ False start! 0 points.";

                setTimeout(nextRound, 1000);
                return;
            }

            clearTimeout(timeoutTimer);

            waiting = false;

            const reactionTime = Math.round(
                performance.now() - startTime
            );

            const points = Math.max(
                0,
                Math.min(
                    100,
                    Math.round(100 - reactionTime / 30)
                )
            );

            totalScore += points;

            button.disabled = true;
            button.textContent = "⚡ " + reactionTime + " ms";

            m.querySelector("#raceMessage").innerHTML = `
                Reaction time: <b>${reactionTime} ms</b>
                <br>
                Round score: <b>${points}/100</b>
            `;

            setTimeout(nextRound, 1300);
        }

        button.onclick = react;

        m.onkeydown = (event) => {
            if (event.key === "Enter") {
                event.preventDefault();
                react();
            }
        };

        const delay = 1500 + Math.random() * 2500;

        reactionTimer = setTimeout(() => {
            if (finished) return;

            waiting = true;
            startTime = performance.now();

            button.textContent = "🟢 GO! CLICK NOW!";
            button.style.background = "#35e28a";
            button.style.color = "#07120b";

            m.querySelector("#raceMessage").textContent =
                "React as fast as you can!";

            timeoutTimer = setTimeout(() => {
                if (!waiting || finished) return;

                waiting = false;
                button.disabled = true;

                m.querySelector("#raceMessage").textContent =
                    "⏰ Time is up! 0 points.";

                setTimeout(nextRound, 1000);
            }, 5000);

        }, delay);
    }

    nextRound();
}
