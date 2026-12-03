import {Mario} from "./mario.js";
import {canvas_height, canvas_width} from "./canvas.js";
import {level1} from "../level1/level1.js";
import {Sound} from "./sound.js";

class Game
{
	constructor()
	{
		this.type = "game";
		// this.objs = [];
		this.player = new Mario(50, 100);
		this.grav = 250;
		this.interval = 300;
		this.game_on = false;

		// Canvas
		this.Canvas = document.getElementById("canvas1");
		this.Canvas.width = canvas_width;
		this.Canvas.height = canvas_height;
		this.can1 = this.Canvas.getContext("2d");

		// level and scenes
		this.level = level1;
		this.scene_num = 0;
		this.scene = level1[this.scene_num];
		this.Set_Scene(this.scene);

		// game music
		this.music = new Sound('./sound/game_music.mp3');

	}

	// --------------------------------------------------------
	game_control ()
	{	
		if (this.game_on == true) {
			this.music.play();
			var objs = this.scene.objs;
			this.player.control(objs, this.Canvas);
			for (let x in objs)
			{
				//console.log(`${this.objs[x].name}, ${this.objs[x].type}`);	
				if (objs[x].type == "enemy" )
					{objs[x].control(objs, this.player, this.Canvas);}
				// else if (objs[x].type == "player")
					// {this.objs[x].control(objs, this.Canvas);}
				else if (objs[x].type == "change")
				{
					objs[x].control(this.player);
					if (objs[x].change == true)
					{
						this.Change_Scene();
					}
				}
				else if (objs[x].type == "trap")
				{
					objs[x].control(this.player);
				} else {}
			}

			// end game
				if (this.player.health == 0){
					this.game_over();
				}
		}
	}

	// ----------------------------------------------------------
	draw_can ()
	{
		var objs = this.scene.objs;
		for (let x in objs)
		{
			if (objs[x].active)
				objs[x].draw(this.Canvas);
		}
	}

	// -----------------------------------------------------------------
	game_over()
	{
		// Stop the Game
		this.game_on = false;
		
		// Display Game Over
		this.can1.font = "100px Arial";
		this.can1.fillStyle = "red";
		this.can1.textAlign = "center";

		var text_x = this.Canvas.width / 2;
		var text_y = this.Canvas.height / 2;
		this.can1.fillText("Game Over", text_x, text_y);


		// Make sure a 4 hearts are black
		this.player.hearts.draw(this.Canvas);

		// Stop music
		this.music.pause();

		// display restart button
		var restart_but = document.getElementById("restart_button");
		restart_but.style.display = "block";
	}

	// ------------------------------------------------------
	game_won()
	{
		this.can1.font = "100px Arial";
		this.can1.fillStyle = "green";
		this.can1.textAlign = "center";

		var text_x = this.Canvas.width / 2;
		var text_y = this.Canvas.height / 2;
		this.can1.fillText("Level 1 Completed", text_x, text_y);
	}

	// -------------------------------------------------------
	bg_color (color)
	{
		this.Canvas.style.backgroundColor = color;
	}	



	// ------------------------------------------------------------------------
	start_player(x, y)
	{
		this.player.chg_image("normal");
		this.player.x = x;
		this.player.y = y;
	}

	// ---------------------------------------------------------------
	Set_Scene (scene)
	{
		this.scene = scene;
		this.bg_color(scene.color);
		this.start_player(scene.x, scene.y);
		scene.objs.push(this.player);
	}

	// ------------------------------------------------------------------
	Change_Scene() {
		var max_scene = this.level.length-1;
		if (this.scene_num < max_scene){
			++this.scene_num;
			this.Set_Scene(this.level[this.scene_num]);
		} else if (this.scene_num == max_scene) {
			// change level
		}
	}

	// ---------------------------------------------------------------
	update_objs(new_obj)
	{
		this.objs = new_obj;
	}


	// -----------------------------------------------------------------------
	animate() {
		//requestAnimationFrame(animate);
		if (this.game_on == true) {
			this.can1.clearRect(0, 0, this.Canvas.width, this.Canvas.height);	
			this.draw_can(); 
		}
	}

	// ---------------------------------------------------------
	start_game() {
		this.game_on = true;
	}

	// ----------------------------------------------------------------
	restart_game() {
		this.player.restart();
		this.scene_num = 0;
		this.scene = level1[this.scene_num];
		var objs = this.scene.objs;
		for (let x in objs)
		{
			//console.log(`${this.objs[x].name}, ${this.objs[x].type}`);	
			if (objs[x].type == "enemy") {
				objs[x].restart();
			} else if (objs[x].type == "change") {
				objs[x].change = false;
			}
		}
		this.Set_Scene(this.scene);
		this.game_on = true;
	}

} // end class

export {Game};