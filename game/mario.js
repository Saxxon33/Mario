import {Hearts} from "./hearts.js";
import {Sound} from "./sound.js";

class Mario
{
	constructor(x, y)
	{
		this.name = "Mario";
		this.type = "player";
		this.x = x;
		this.y = y;
		this.width = 80;
		this.height = 150;
		
		this.top = this.y;
		this.bot = this.y + this.height;
		this.lt_side = this.x;
		this.rt_side = this.x + this.width;

		// this.color = color;
		this.v_x = 50;
		this.v_jx = 100;
		this.v_jy = 250;
		this.v_grav = 250;
		
		//movement
		this.jump = false;
		this.gravity_on = false; // falling
		this.right = false;
		this.left = false;

		// Images
		this.rt_num = 0;
		this.lt_num = 0;
		this.img_dir = "./img/Mario";
		this.normal_img = new Image();
		this.normal_img.src = this.img_dir + '/mario4.png';
		this.img = this.normal_img;		
		
		this.walk_rt1 = new Image();
		this.walk_rt1.src = this.img_dir + '/mario_rt.png';	
		this.walk_rt2 = new Image();
		this.walk_rt2.src = this.img_dir + '/mario_rt2.png';
		this.walk_rt = [this.walk_rt1, this.walk_rt2];

		this.walk_lt1 = new Image();
		this.walk_lt1.src = this.img_dir + '/mario_lt.png';
		this.walk_lt2 = new Image();
		this.walk_lt2.src = this.img_dir + '/mario_lt2.png';
		this.walk_lt = [this.walk_lt1, this.walk_lt2];

		this.jump_rt = new Image();
		this.jump_rt.src = this.img_dir + "/mario_jump_rt.png";
		this.jump_lt = new Image();
		this.jump_lt.src = this.img_dir  + "/mario_jump_lt.png";
		this.jump_cen = new Image();
		this.jump_cen.src = this.img_dir + "/mario_jump_cen.png";

		this.active = true;
		
		// health
		this.health = 4;
		this.health_max = 4;
		this.hearts = new Hearts();
		this.damage = false;
		this.damage_cnt = 0;

		// Sound
		this.jump_sound = './sound/boing.mp3';
		this.hurt_sound = './sound/pain.mp3';
		this.death_sound = './sound/death_scream.mp3';
	}

	// *******************************************************
	draw (Canvas)
	{
		var can1 = Canvas.getContext("2d");
		can1.drawImage(this.img, this.x, this.y, this.width, this.height);

		// Draw hearts
		if (this.type == "player"){
			this.hearts.draw(Canvas);
		}
	}

	// ******************************************************
	control(all_obj, Canvas)
	{
		this.gravity(all_obj, Canvas);
		// this.hearts.control(this.health);
	}

	// *******************************************************
	// Move Functions
	move_left(non_play, Canvas)
	{
		if (this.gravity_on == false)
		{
			this.chg_image("left");
			var move = this.Collision_Left(non_play, Canvas, this.v_x);
			this.left = true;
			this.right = false;
			this.x -= move;
		}
	}

	// ----------------------------------------------------------------
	move_right(non_play, Canvas)
	{
		if (this.gravity_on == false)
		{
			this.chg_image("right");
			var move = this.Collision_Right(non_play, Canvas);
			this.right = true;
			this.left = false;
			this.x += move;
		}
	}

	// ------------------------------------------------------------
	move_jump(non_play, Canvas)
	{
		this.play_jump_sound();
		//this.jump_sound.cloneNode(true).play();
		if (this.jump == false)
		{
			this.jump = true;
			this.y -= this.v_jy;
			if (this.right)
			{
				this.chg_image("jump_right");
				var move = this.Collision_Right(non_play, Canvas);
				this.x += move;
				//console.log(`jump: ${this.y}`);
			}
			else if (this.left)
			{
				this.chg_image("jump_left");
				var move = this.Collision_Left(non_play, Canvas);
				this.x -= move;
				// console.log(`jump: ${this.y}`);
			} else {
				this.chg_image("jump_cen");
				// console.log(`jump: ${this.y}`);
			}
		}
	}

	

	// ********************************************************
	gravity (all_obj, Canvas)
	{
		var move_amt = this.Collision_Down(all_obj, Canvas);	
		this.y += move_amt;
		if (move_amt > 0) {	 // jumping/ falling
			this.gravity_on = true;	
		} else if (move_amt == 0){ // landed on something
			this.gravity_on = false;
			this.jump = false;

			if (this.right == true){
				this.chg_image("right");
			} else if (this.left == true){
				this.chg_image("left"); 
			} else {
				this.chg_image("normal");
			}
		}
		this.update_coord();
		// console.log(`gravity: ${this.gravity_on}`);

	}	


	// ****************************************************
	update_coord()
	{
		this.top = this.y;
		this.bot = this.y + this.height;
		this.rt_side = this.x + this.width;
		this.lt_side = this.x;
		// console.log(`coord: ${this.x}, ${this.y}`);
	}

	// *******************************************************
	chg_image (dir)
	{
		// changes images
		switch (dir)
		{
			case "normal":
				this.img = this.normal_img;
				break;
			case "right":
				this.img = this.walk_rt[this.rt_num];
				var walk_len = this.walk_rt.length -1;
				if (this.rt_num == walk_len)
					{this.rt_num = 0;}
				else 
					{++this.rt_num;}
				break;
			case "left":
				this.img = this.walk_lt[this.lt_num];
				var walk_len = this.walk_lt.length -1;
				if (this.lt_num == walk_len)
					{this.lt_num = 0;}
				else 
					{++this.lt_num;}
				break;
			case "jump_left":
				this.img = this.jump_lt;
				break;
			case "jump_right":
				this.img = this.jump_rt;
				break;
			case "jump_cen":
				this.img = this.jump_cen;
				break;
		}
	}

	// *******************************************************
	Collision_Down(objects, Canvas)
	{
		this.update_coord();
		var hit_obj = null;
		//  this.jump = true;
		var dist = this.v_grav;
		var move_dist = this.bot + this.v_grav;

		for (let b in objects)
		{
			// console.log(`object: ${objects[b].name}, ${objects[b].type}`);
			if (objects[b].active) {				
				if (move_dist >= objects[b].top && objects[b].top >= this.bot)
				{
					// console.log(`check ${objects[b].name}`);
					var x1 = this.lt_side;
					var x2 = this.rt_side; 
					var obj_x1 = objects[b].lt_side;
					var obj_x2 = objects[b].rt_side;
					var obj_y = objects[b].top;
					
					for (let i = x1; i <= x2; i++)
					{
						if (i > obj_x1 && i < obj_x2){
							// land_object = true;
							var dist2 = obj_y - this.bot;
						}

					}		
				}

				if (dist2 < dist) {
					dist = dist2;
					hit_obj = objects[b];
				}
			}
		}

		// jump on enemy
		if (hit_obj != null){
			this.hit(hit_obj, "down");
		}
					
		// land on ground
		if (dist == this.v_grav)
		{
			if (move_dist >= Canvas.height) {
				
				dist = Canvas.height - this.bottom;
			}
		}	
		return dist;
	}
		

	// ---------------------------------------------
	Collision_Right(objects, Canvas){
		this.update_coord();
		var hit_obj = null;
		var dist = this.v_x;
		var move_dist = this.rt_side + dist;

		// Object Collisions
		for (let b in objects)
		{
			if (objects[b].active)
			{
				if (move_dist >= objects[b].x &&  objects[b].x >= this.rt_side)
				{
					var obj_y1 = objects[b].top;
					var obj_y2 = objects[b].bot;
					for(let i= this.top; i <= this.bot ; i++)
					{
						if (i > obj_y1 && i < obj_y2){
							var dist2 = objects[b].lt_side- (this.rt_side);
						}
					}
				}
			}
			if (dist2 < dist){
				dist = dist2;
				hit_obj = objects[b];	
			}
		}

		// hit enemy
		if (hit_obj != null){
			this.hit(hit_obj, "right");
		}

		// Screen Boundary
		if (dist == this.v_x) {
			if (move_dist >= Canvas.width) {
				dist = Canvas.width - this.rt_side;			
			}
		}
		return dist;
	}
	
	// -------------------------------------------
	Collision_Left(objects, Canvas) {
		this.update_coord();
		var hit_obj = null;
		var dist = this.v_x;
		var move_dist = this.x- dist;
		// var x2 = this.x + this.width;

		for (let b in objects)
		{
			if (objects[b].active)
			{
				var obj_x2 = objects[b].rt_side;
				if (move_dist <= obj_x2 &&  this.x >= obj_x2)
				{
					var obj_y1 = objects[b].top;
					var obj_y2 = objects[b].bot;
					for(let i= this.top; i <= this.bot ; i++)
					{
						if (i > obj_y1 && i < obj_y2)
							var dist2 = this.x - obj_x2;
					}
				}
			}
			if (dist2 < dist) {
				dist = dist2;
				hit_obj = objects[b];
			}
		}

		// hit enemy
		if (hit_obj != null){
			this.hit(hit_obj, "left");
		}

		// Screen Boundary
		if (dist == this.v_x){
			if (move_dist <= 0) {
				dist = this.x;			
			}
		}	
		return dist;

	}

	// ---------------------------------------------------------------
	hit (obj, dir) {
		if (obj.type == "enemy") {
			if (dir == "down"){
				// console.log(`Mario: ${obj.name} is hit`);
				obj.is_hit();
			}
		}
	}

	// ---------------------------------------------------------------
	is_hit()
	{
		if (this.health > 0) // && this.damage == false)
		{
			this.play_hurt_sound();
			this.health -= 1;
			this.hearts.Heart_Decrease();
		}
	}

	// -----------------------------------------------------------
	is_dead()
	{
		this.play_death_sound();
		this.health = 0;
		this.hearts.Heart_Zero();
	}

	// -----------------------------------------------------------
	player_move (event, game_objs, Canvas) {
		// Move Player
		var key = event.which || event.keyCode;

		switch(key)
		{
			case 87: // w key
			case 38: //Up arrow
				this.move_jump(game_objs, Canvas);
				break;
			case 65: // a key
			case 37: //left arrow
				this.move_left(game_objs, Canvas);
				break;
			case 68: // d key
			case 39: //right arrow
				this.move_right(game_objs, Canvas);
				break;
		}	
	}

	// ---------------------------------------------------
	player_stop(event) {
		var key = event.which || event.keyCode;
		//alert("key is " + key);

		switch(key)
		{
			case 65: // a key
			case 37: //left arrow
				this.left = false;
				break;

			case 68: // d key
			case 39: //right arrow
				this.right = false;
				break;
		}
		this.update_coord();
	}

	// ---------------------------------------------------------------------
	restart() {
		this.health = this.health_max;
		if (this.type == "player") {
			this.hearts.heart_num = this.health_max;
		}
	}

	// ----------------------------------------------------------------------
	play_jump_sound() {	
		if (this.type == "player") {
			var new_sound = new Sound(this.jump_sound);
			new_sound.play();
		}
	}

	// ----------------------------------------------------------------------
	play_hurt_sound() {
		if (this.type == "player") {
			var new_sound = new Sound(this.hurt_sound);
			new_sound.play();
		}
	}

	// ----------------------------------------------------------------------
	play_death_sound() {
		if (this.type == "player") {
			var new_sound = new Sound(this.death_sound);
			new_sound.play();
		}
	}

} // end class

export {Mario};