import {Mario} from "./mario.js";
import {canvas_height, canvas_width} from "./canvas.js";
import {level1} from "../level1/level1.js";

class Game
{
	constructor()
	{
		this.type = "game";
		// this.objs = [];
		this.player = new Mario(50, 100);
		this.grav = 250;
		this.interval = 300;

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
		// Mario is killed
		//hearts.heart_num = 0;

		this.can1.font = "100px Arial";
		this.can1.fillStyle = "red";
		this.can1.textAlign = "center";

		var text_x = this.Canvas.width / 2;
		var text_y = this.Canvas.height / 2;
		this.can1.fillText("Game Over", text_x, text_y);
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

	// --------------------------------------------------------
	game_control ()
	{	
		var objs = this.scene.objs;
		this.player.control(objs, this.Canvas);
		for (let x in objs)
		{
			// console.log(`${this.objs[x].name}, ${this.objs[x].type}`);	
			if (objs[x].type == "enemy" )
				{objs[x].control(objs, this.player, this.Canvas);}
			// else if (objs[x].type == "player")
				// {this.objs[x].control(objs, this.Canvas);}
			else if (objs[x].type == "change")
			{
				objs[x].control(this.player);
				if (objs[x].change == true)
				{
					// console.log("door open");
					this.Change_Scene();
					// this.new_scene(this.objs[x].next);
					// console.log("Scene2");
				}
			}
			else if (objs[x].type == "trap")
			{
				objs[x].control(this.player);
			} else {}

		}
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
		//console.log("Change Scene");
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
		this.can1.clearRect(0, 0, this.Canvas.width, this.Canvas.height);	
		this.draw_can(); 

		if (this.player.health == 0)
		{
			this.game_over();
			// clearInterval(game_loop);
		}
		/*
		if (kuppa1.health == 0)
		{
			game1.game_won();
			//clearInterval(game_loop);
		}
		*/
	}


} // end class

export {Game};