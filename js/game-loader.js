
export async function startGame(game, mount, onComplete, level = 1) {
    const gamePath = "./games/" + game.id + ".js";
    const mod = await import(gamePath);
    mod.play(mount, onComplete, level);
}
