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

