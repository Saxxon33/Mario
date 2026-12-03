import {Game} from './game/game.js';

// Game Objects 
var game1 = new Game();

addEventListener('keydown', function (event){
	game1.player.player_move(event, game1.scene.objs, game1.Canvas);
});

addEventListener('keyup', function (event){
	game1.player.player_stop(event);
});

// *****************************************************
var game_loop = setInterval(function (){
	game1.animate();
	game1.game_control();}
	,game1.interval
);

/*
function game_loop(timestamp) {
	animate();
	requestAnimationFrame(game_loop);
}

requestAnimationFrame(game_loop);
*/

function start_game() {
	game1.start_game();
	var start_but = document.getElementById("start_button");
	start_but.style.display = "none";
}

function restart() {
	game1.restart_game();
	var restart_but = document.getElementById("restart_button");
	restart_but.style.display = "none";
}

var start = document.getElementById("start_button");
start.addEventListener('click', start_game);

var start = document.getElementById("restart_button");
start.addEventListener('click', restart);