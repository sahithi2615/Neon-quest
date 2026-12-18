
export function play(m, onDone, level = 1) {
    const totalRounds = 5;
    const passingScore = 200;

    let round = 0;
    let totalScore = 0;
    let reactionTimer = null;
    let timeoutTimer = null;
    let nextTimer = null;
    let startTime = 0;
    let waiting = false;
    let finished = false;
    let roundActive = false;

    function showScreen(content) {
        m.innerHTML = `
            <div class="game-ui">
                ${content}
            </div>
        `;
    }

    function cleanupTimers() {
        clearTimeout(reactionTimer);
        clearTimeout(timeoutTimer);
        clearTimeout(nextTimer);
    }

    function nextRound() {
        if (finished) return;

        cleanupTimers();

        if (round >= totalRounds) {
            finished = true;
            roundActive = false;
            waiting = false;

            const average = Math.round(totalScore / totalRounds);
            const passed = totalScore >= passingScore;

            showScreen(`
                <div class="big-number">
                    ${passed ? "🏆" : "❌"}
                </div>

                <h2>${passed ? "LEVEL PASSED!" : "LEVEL FAILED!"}</h2>

                <p>Level ${level}</p>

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

            document.removeEventListener("keydown", handleEnter);
            onDone(totalScore, passed);
            return;
        }

        round++;
        waiting = false;
        roundActive = true;

        showScreen(`
            <p>LEVEL ${level} • ROUND ${round}/${totalRounds}</p>
            <h2>REACTION RACER</h2>

            <div class="big-number">🏎️</div>

            <p>Wait for the GREEN signal...</p>

            <button id="raceBtn" class="game-btn" type="button">
                WAIT...
            </button>

            <p id="raceMessage">Don't click too early!</p>

            <p>Press ENTER or click the button!</p>
        `);

        const button = m.querySelector("#raceBtn");

        button.style.background = "#ff4545";
        button.style.color = "white";

        function react() {
            if (finished || !roundActive || button.disabled) return;

            // False start
            if (!waiting) {
                roundActive = false;

                clearTimeout(reactionTimer);
                clearTimeout(timeoutTimer);

                button.disabled = true;

                m.querySelector("#raceMessage").textContent =
                    "❌ False start! 0 points.";

                nextTimer = setTimeout(nextRound, 1000);
                return;
            }

            // Valid reaction
            waiting = false;
            roundActive = false;

            clearTimeout(timeoutTimer);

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

            nextTimer = setTimeout(nextRound, 1300);
        }

        button.onclick = react;

        const delay = 1500 + Math.random() * 2500;

        reactionTimer = setTimeout(() => {
            if (finished || !roundActive) return;

            waiting = true;
            startTime = performance.now();

            button.textContent = "🟢 GO! CLICK NOW!";
            button.style.background = "#35e28a";
            button.style.color = "#07120b";

            m.querySelector("#raceMessage").textContent =
                "React as fast as you can!";

            timeoutTimer = setTimeout(() => {
                if (!waiting || finished || !roundActive) return;

                waiting = false;
                roundActive = false;

                button.disabled = true;

                m.querySelector("#raceMessage").textContent =
                    "⏰ Time is up! 0 points.";

                nextTimer = setTimeout(nextRound, 1000);
            }, 5000);

        }, delay);
    }

    function handleEnter(event) {
        if (event.key !== "Enter") return;

        // Ignore Enter when the game is not active.
        if (!m.isConnected || finished || !roundActive) return;

        event.preventDefault();
        event.stopPropagation();

        const button = m.querySelector("#raceBtn");

        if (button && !button.disabled) {
            button.click();
        }
    }

    document.addEventListener("keydown", handleEnter);

    nextRound();
}
