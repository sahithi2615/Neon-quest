import { games } from "./games/index.js";
import { startGame } from "./game-loader.js";

const SUPABASE_URL = "https://iaiizasckgjgcemcpesn.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_WkI4iw2bP7AlGkhAPd-6JA_wwvgNjhX";

const configured =
    SUPABASE_URL.startsWith("https://") &&
    !SUPABASE_URL.includes("PASTE_") &&
    !SUPABASE_ANON_KEY.includes("PASTE_");

const db = configured
    ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
    : null;

let user = null;
let authMode = "login";
let currentGame = null;
let musicOn = false;
let soundOn = true;
let progress = {};
let levelProgress = {};
let selectedLevel = 1;

const $ = id => document.getElementById(id);

const authView = $("authView");
const appView = $("appView");

function msg(text) {
    $("authMessage").textContent = text;
}


// ==========================================
// BACKGROUND MUSIC AND SOUND
// ==========================================

const bgMusic = new Audio("./js/music/background.mp3");

bgMusic.loop = true;
bgMusic.volume = 0.25;

function tone() {
    // Sound effect placeholder
}

function startMusic() {
    if (musicOn && soundOn) {
        bgMusic.play().catch(() => {});
    }
}

function stopMusic() {
    bgMusic.pause();
}

function updateAudio() {
    if (musicOn && soundOn) {
        startMusic();
    } else {
        stopMusic();
    }
}

$("musicToggle").onclick = () => {
    musicOn = !musicOn;

    $("musicToggle").innerHTML = musicOn
        ? "♫ <span>Music ON</span>"
        : "♫ <span>Music</span>";

    updateAudio();
};

$("soundToggle").onclick = () => {
    soundOn = !soundOn;

    $("soundToggle").innerHTML = soundOn
        ? "◖ <span>Sound ON</span>"
        : "◖ <span>Sound OFF</span>";

    updateAudio();
};


// ==========================================
// AUTHENTICATION: LOGIN AND SIGNUP
// ==========================================

document.querySelectorAll(".tab").forEach(button => {

    button.onclick = () => {

        authMode = button.dataset.tab;

        document.querySelectorAll(".tab").forEach(tab => {
            tab.classList.toggle("active", tab === button);
        });

        $("authSubmit").innerHTML =
            authMode === "login"
                ? "ENTER DASHBOARD ↗"
                : "CREATE ACCOUNT ↗";

        msg("");
    };
});


// ==========================================
// EMAIL AND PASSWORD AUTHENTICATION
// ==========================================

$("authForm").onsubmit = async event => {

    event.preventDefault();

    const email = $("email").value.trim();
    const password = $("password").value;

    if (!db) {
        msg("First connect Supabase. Follow SETUP.md.");
        return;
    }

    $("authSubmit").disabled = true;
    msg("Please wait…");

    try {

        const result =
            authMode === "login"
                ? await db.auth.signInWithPassword({
                    email,
                    password
                })
                : await db.auth.signUp({
                    email,
                    password
                });

        if (result.error) throw result.error;

        if (
            result.data.user &&
            !result.data.session &&
            authMode === "signup"
        ) {

            msg("Account created! You can now login.");

        } else if (result.data.session) {

            await enter(result.data.user);
        }

    } catch (error) {

        msg(error.message);

    } finally {

        $("authSubmit").disabled = false;
    }
};


// ==========================================
// LOGOUT
// ==========================================

$("logoutBtn").onclick = async () => {

    if (db) {
        await db.auth.signOut();
    }

    user = null;
    progress = {};
    levelProgress = {};

    appView.classList.add("hidden");
    authView.classList.remove("hidden");
};


// ==========================================
// ENTER DASHBOARD
// ==========================================

async function enter(u) {

    user = u;

    $("userEmail").textContent = u.email || "Player";

    authView.classList.add("hidden");
    appView.classList.remove("hidden");

    $("dashboardView").classList.remove("hidden");
    $("gameView").classList.add("hidden");

    await loadProgress();
}


// ==========================================
// LOAD USER PROGRESS
// ==========================================

async function loadProgress() {

    progress = {};
    levelProgress = {};

    if (db && user) {

        const { data, error } = await db
            .from("game_progress")
            .select("*")
            .eq("user_id", user.id);

        if (!error) {
            (data || []).forEach(item => {
                progress[item.game_key] = item;
            });
        }

        const levelResult = await db
            .from("game_level_progress")
            .select("*")
            .eq("user_id", user.id);

        if (!levelResult.error) {

            (levelResult.data || []).forEach(item => {

                (levelProgress[item.game_key] ||= {})[
                    item.level_no
                ] = item;

            });
        }
    }

    renderDashboard();
}


// ==========================================
// SAVE GAME SCORE
// ==========================================

async function saveScore(game, score) {

    const old = progress[game.id] || {};

    const row = {

        user_id: user.id,
        game_key: game.id,

        best_score: Math.max(
            score,
            old.best_score || 0
        ),

        last_score: score,
        plays: (old.plays || 0) + 1,
        xp: (old.xp || 0) + Math.max(5, score),

        updated_at: new Date().toISOString()
    };

    if (db) {

        const { error } = await db
            .from("game_progress")
            .upsert(row, {
                onConflict: "user_id,game_key"
            });

        if (error) {

            console.error(error);

            $("resultBar").textContent =
                "Score shown locally; cloud save failed: " +
                error.message;
        }
    }

    progress[game.id] = row;

    renderDashboard();
}


// ==========================================
// SAVE LEVEL PROGRESS
// ==========================================

async function saveLevel(game, level, score) {

    const row = {

        user_id: user.id,
        game_key: game.id,
        level_no: level,

        best_score: Math.max(
            score,
            levelProgress[game.id]?.[level]?.best_score || 0
        ),

        completed: true,
        updated_at: new Date().toISOString()
    };

    if (db) {

        const { error } = await db
            .from("game_level_progress")
            .upsert(row, {
                onConflict: "user_id,game_key,level_no"
            });

        if (error) {

            console.error(error);

            $("resultBar").textContent =
                "Level complete locally; cloud level save failed: " +
                error.message;
        }
    }

    (levelProgress[game.id] ||= {})[level] = row;
}


// ==========================================
// RENDER DASHBOARD
// ==========================================

function renderDashboard() {

    const rows = games.map(game =>
        progress[game.id] || {}
    );

    $("totalXp").textContent = rows.reduce(
        (sum, item) => sum + (item.xp || 0),
        0
    );

    $("gamesPlayed").textContent = rows.reduce(
        (sum, item) => sum + (item.plays || 0),
        0
    );

    $("bestScore").textContent = Math.max(
        0,
        ...rows.map(item => item.best_score || 0)
    );


    $("gameGrid").innerHTML = games.map(game => {

        const p = progress[game.id] || {};

        return `
            <article class="game-card glass"
                data-id="${game.id}"
                style="--accent:${game.color};--glow:${game.color}">

                <div class="game-icon">${game.icon}</div>

                <h3>${game.title}</h3>

                <p>${game.short}</p>

                <div class="card-bottom">
                    <span>${game.category.toUpperCase()}</span>
                    <b>BEST ${p.best_score || 0} ↗</b>
                </div>

            </article>
        `;

    }).join("");


    document.querySelectorAll(".game-card").forEach(card => {

        card.onclick = () => {
            openGame(card.dataset.id);
        };

    });


    $("progressList").innerHTML = games.map(game => {

        const completed = Object.values(
            levelProgress[game.id] || {}
        ).filter(item => item.completed).length;

        const percentage = Math.min(
            100,
            completed * 5
        );

        return `
            <div class="progress-row">

                <div class="progress-name">
                    <span>${game.icon}</span>
                    <b>${game.title}</b>
                </div>

                <div class="progress-track">
                    <i style="width:${percentage}%"></i>
                </div>

                <strong>${completed}/20 levels</strong>

            </div>
        `;

    }).join("");
}


// ==========================================
// LEVEL UNLOCKING SYSTEM
// ==========================================

function unlockedLevel(id) {

    const done = Object.keys(levelProgress[id] || {})

        .filter(key =>
            levelProgress[id][key]?.completed
        )

        .map(Number);

    return Math.min(
        20,
        Math.max(1, ...done.map(number => number + 1))
    );
}


// ==========================================
// RENDER LEVEL SELECTION
// ==========================================

function renderLevelPicker() {

    const unlocked = unlockedLevel(currentGame.id);

    const completedCount = Object.values(
        levelProgress[currentGame.id] || {}
    ).filter(item => item.completed).length;

    $("levelPicker").innerHTML = `

        <div class="level-head">

            <b>CHOOSE YOUR LEVEL</b>

            <span>${completedCount}/20 COMPLETED</span>

        </div>

        <div class="level-grid">

            ${Array.from({ length: 20 }, (_, index) => {

                const number = index + 1;

                const done =
                    !!levelProgress[currentGame.id]?.[number]?.completed;

                const locked = number > unlocked;

                return `

                    <button
                        class="level-btn ${done ? "done" : ""} ${number === selectedLevel ? "selected" : ""}"
                        data-level="${number}"
                        ${locked ? "disabled" : ""}
                    >

                        ${locked ? "🔒" : done ? "✓" : number}

                    </button>

                `;

            }).join("")}

        </div>

        <p class="tiny muted">
            Complete a level to unlock the next one.
            Difficulty increases as you advance.
        </p>
    `;


    $("levelPicker")
        .querySelectorAll(".level-btn:not(:disabled)")
        .forEach(button => {

            button.onclick = () => {

                selectedLevel = Number(button.dataset.level);

                renderLevelPicker();

                $("gameStatus").textContent =
                    "LEVEL " + selectedLevel + " READY";

                $("resultBar").classList.add("hidden");

                $("gameMount").innerHTML = `

                    <div class="ready-state">

                        <div class="ready-symbol">✦</div>

                        <h2>LEVEL ${selectedLevel}</h2>

                        <p class="muted">
                            Press Start Game when you are ready.
                        </p>

                    </div>

                `;
            };

        });
}


// ==========================================
// OPEN SELECTED GAME
// ==========================================

function openGame(id) {

    currentGame = games.find(game =>
        game.id === id
    );

    if (!currentGame) return;

    selectedLevel = unlockedLevel(id);

    $("dashboardView").classList.add("hidden");
    $("gameView").classList.remove("hidden");

    $("gameTitle").textContent = currentGame.title;
    $("gameTagline").textContent = currentGame.short;
    $("gameCategory").textContent = currentGame.category;

    $("gameNumber").textContent =
        String(games.indexOf(currentGame) + 1).padStart(2, "0");

    $("gameInstructions").textContent =
        currentGame.instructions;

    $("gameBest").textContent =
        progress[id]?.best_score || 0;

    $("gameStatus").textContent = "READY";

    renderLevelPicker();

    $("resultBar").classList.add("hidden");

    $("gameMount").innerHTML = `

        <div class="ready-state">

            <div class="ready-symbol">✦</div>

            <h2>YOUR NEXT QUEST</h2>

            <p class="muted">
                Press Start Game when you are ready.
            </p>

        </div>

    `;
}


// ==========================================
// SCROLL TO GAME AREA
// ==========================================

function scrollToGame() {

    $("gameMount").scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}


// ==========================================
// BACK TO DASHBOARD
// ==========================================

$("backBtn").onclick = () => {

    if (currentGame) {

        $("gameView").classList.add("hidden");

        $("dashboardView").classList.remove("hidden");

        $("resultBar").classList.add("hidden");

        renderDashboard();
    }
};


// ==========================================
// HOW TO PLAY INSTRUCTIONS
// ==========================================

function showHow() {

    if (!currentGame) return;

    $("modalInstructions").textContent =
        currentGame.instructions;

    $("howModal").classList.remove("hidden");
}

$("showHowBtn").onclick = showHow;

$("closeHow").onclick = () => {

    $("howModal").classList.add("hidden");
};


// ==========================================
// START GAME FROM INSTRUCTIONS
// ==========================================

$("modalStart").onclick = () => {

    $("howModal").classList.add("hidden");

    launch();
};


// ==========================================
// START GAME BUTTON
// ==========================================

$("startBtn").onclick = launch;


// ==========================================
// GAME LAUNCH AND PASS / FAIL SYSTEM
// ==========================================

async function launch() {

    if (!currentGame) return;

    // Smoothly scroll down to the game area
    scrollToGame();

    $("resultBar").classList.add("hidden");

    $("gameStatus").textContent =
        "LEVEL " + selectedLevel + " PLAYING";

    tone(660);

    await startGame(

        currentGame,

        $("gameMount"),

        async (score, passed = true) => {

            // FAIL: REPLAY SAME LEVEL

            if (!passed) {

                $("gameStatus").textContent =
                    "LEVEL " + selectedLevel + " FAILED";

                $("resultBar").classList.remove("hidden");

                $("resultBar").innerHTML = `

                    <div>

                        ❌ LEVEL ${selectedLevel} FAILED!

                        <br>

                        Score: ${score}%

                    </div>

                    <button id="replayLevelBtn" class="primary">

                        🔄 REPLAY LEVEL ${selectedLevel}

                    </button>

                `;

                $("replayLevelBtn").onclick = () => {
                    launch();
                };

                return;
            }


            // PASS: SAVE SCORE AND LEVEL

            tone(880, 0.2);

            $("gameStatus").textContent =
                "LEVEL " + selectedLevel + " COMPLETED";

            $("resultBar").classList.remove("hidden");

            await saveScore(currentGame, score);

            await saveLevel(
                currentGame,
                selectedLevel,
                score
            );

            $("gameBest").textContent =
                progress[currentGame.id]?.best_score || score;

            renderLevelPicker();


            // LEVEL 20 CHAMPION

            if (selectedLevel === 20) {

                $("resultBar").innerHTML = `

                    🏆 EXPERT CHAMPION!

                    <br>

                    You completed all 20 levels.

                    <br>

                    Score: ${score}

                `;

            } else {

                const next = selectedLevel + 1;

                $("resultBar").innerHTML = `

                    <div>

                        🎉 Level ${selectedLevel} Completed!

                        <br>

                        Score: ${score}

                    </div>

                    <button id="nextLevelBtn" class="primary">

                        NEXT LEVEL ${next} ➜

                    </button>

                `;

                $("nextLevelBtn").onclick = () => {

                    selectedLevel = next;

                    launch();
                };


                // HANGMAN: AUTO SCROLL TO NEXT LEVEL BUTTON

                if (currentGame.id === "hangman") {

                    setTimeout(() => {

                        $("nextLevelBtn")?.scrollIntoView({

                            behavior: "smooth",

                            block: "center"

                        });

                    }, 150);
                }
            }
        },

        selectedLevel
    );
}


// ==========================================
// HOW TO PLAY MODAL
// ==========================================

$("howModal").addEventListener("click", event => {

    if (event.target === $("howModal")) {

        $("howModal").classList.add("hidden");
    }
});


// ==========================================
// AUTO LOGIN SESSION
// ==========================================

if (db) {

    db.auth.getSession().then(({ data }) => {

        if (data.session) {
            enter(data.session.user);
        }

    });

    db.auth.onAuthStateChange((_event, session) => {

        if (session && !user) {
            enter(session.user);
        }

    });

} else {

    msg("Connect your free Supabase project to enable login and cloud scores. See SETUP.md.");
}


// ==========================================
// RESET ONLY THE CURRENT USER'S PROGRESS
// ==========================================

$("resetProgressBtn").onclick = async () => {

    if (!user || !db) {

        alert("Please login first.");

        return;
    }

    const confirmReset = confirm(

        "Are you sure? Your scores, XP and all level progress will be deleted. This cannot be undone."

    );

    if (!confirmReset) return;

    try {

        const { error: scoreError } = await db
            .from("game_progress")
            .delete()
            .eq("user_id", user.id);

        if (scoreError) throw scoreError;


        const { error: levelError } = await db
            .from("game_level_progress")
            .delete()
            .eq("user_id", user.id);

        if (levelError) throw levelError;


        progress = {};
        levelProgress = {};

        renderDashboard();

        alert("Your progress has been reset successfully!");

    } catch (error) {

        alert("Could not reset progress: " + error.message);
    }
};