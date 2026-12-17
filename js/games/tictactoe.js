
export function play(m, onDone, level = 1) {
    let board = Array(9).fill("");
    let ended = false;
    let playerTurn = true;

    const winningLines = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8],
        [0, 3, 6], [1, 4, 7], [2, 5, 8],
        [0, 4, 8], [2, 4, 6]
    ];

    function getWinner() {
        for (const [a, b, c] of winningLines) {
            if (board[a] && board[a] === board[b] &&
                board[b] === board[c]) {
                return board[a];
            }
        }
        return null;
    }

    function computerMove() {
        const empty = board
            .map((value, index) => value === "" ? index : -1)
            .filter(index => index !== -1);

        if (!empty.length) return;

        // Higher levels make smarter moves.
        if (level >= 6) {
            for (const mark of ["O", "X"]) {
                for (const index of empty) {
                    board[index] = mark;
                    const wins = getWinner() === mark;
                    board[index] = "";

                    if (wins) {
                        makeMove(index, false);
                        return;
                    }
                }
            }
        }

        if (level >= 13 && empty.includes(4)) {
            makeMove(4, false);
            return;
        }

        const randomIndex =
            empty[Math.floor(Math.random() * empty.length)];

        makeMove(randomIndex, false);
    }

    function finish(message, score) {
        ended = true;
        drawBoard();
        m.querySelector("#status").textContent = message;
        onDone(score);
    }

    function makeMove(index, isPlayer = true) {
        if (ended || board[index] !== "") return;

        board[index] = isPlayer ? "X" : "O";

        const winner = getWinner();

        if (winner === "X") {
            finish("🎉 You Win!", 100 + level * 10);
            return;
        }

        if (winner === "O") {
            finish("🤖 Computer Wins!", 0);
            return;
        }

        if (board.every(cell => cell !== "")) {
            finish("🤝 It's a Draw!", 50);
            return;
        }

        playerTurn = !isPlayer;
        drawBoard();

        if (!isPlayer) {
            m.querySelector("#status").textContent = "Your turn!";
        } else {
            m.querySelector("#status").textContent =
                "Computer is thinking...";
            setTimeout(computerMove, 450);
        }
    }

    function drawBoard() {
        m.innerHTML = `
            <div style="text-align:center;padding:20px;">
                <p style="color:#aab0cc;">LEVEL ${level} • ${
                    level >= 13 ? "HARD" :
                    level >= 6 ? "MEDIUM" : "EASY"
                }</p>

                <h2 style="color:#fff;">TIC TAC TOE</h2>

                <p style="color:#aab0cc;">
                    You are <b style="color:#36eaff;">X</b>
                    • Computer is <b style="color:#ff4fc8;">O</b>
                </p>

                <div id="tttBoard" style="
                    display:grid;
                    grid-template-columns:repeat(3, 85px);
                    grid-template-rows:repeat(3, 85px);
                    gap:8px;
                    justify-content:center;
                    margin:25px auto;
                ">
                    ${board.map((cell, index) => `
                        <button data-index="${index}"
                            style="
                                width:85px;
                                height:85px;
                                font-size:34px;
                                font-weight:bold;
                                border:1px solid #55508d;
                                border-radius:12px;
                                background:#17152f;
                                color:${cell === "X" ? "#36eaff" : "#ff4fc8"};
                                cursor:pointer;
                            "
                            ${cell || ended || !playerTurn ? "disabled" : ""}
                        >${cell}</button>
                    `).join("")}
                </div>

                <p id="status" style="color:#36eaff;">
                    Your turn!
                </p>
            </div>
        `;

        m.querySelectorAll("[data-index]").forEach(button => {
            button.addEventListener("click", () => {
                makeMove(Number(button.dataset.index));
            });
        });
    }

    drawBoard();
}
