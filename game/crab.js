import {Mario} from "./mario.js";
import {Sound} from "./sound.js";


class Crab extends Mario
{
	constructor(x, y) 
	{
		super(x, y);
		
		this.name = "Crab";
		this.type = "enemy";
		this.width = 100;
		this.height = 50;

		this.img1 = new Image();
		this.img1.src = './img/crab1.png';
		this.img2 = new Image();
		this.img2.src = './img/crab2.png';
		this.img = this.img1;
		this.imgs = [this.img1, this.img2];
		this.img_num = 0;

		this.active = true;
		this.top = this.y;
		this.bot = this.y + this.height;
		this.lt_side = this.x;
		this.rt_side = this.x + this.width;

		//health
		this.health = 1;
		this.health_max =1;
		this.start_x = x;
		this.start_y = y;

		// sound
		this.puff_sound = './sound/puff.mp3';
	}

	// ------------------------------------------------
	control(non_play, play, Canvas)
	{
		// console.log(`crab: ${this.x}, ${this.y}`);
		this.update_coord();
		this.gravity(non_play, Canvas);
		if (this.active)
		{
			this.chg_img();
			
			// this.hit(play);
			var task = Math.floor(Math.random() * 2);
		
			//non_play.push(play);
			switch (task)
			{
				case 0:
					// console.log("crab 0");
					this.move_right(non_play, Canvas);
					break;
				case 1:
					// console.log("crab 1");
					this.move_left(non_play, Canvas);
					break;
			}
		}

	}

	// ----------------------------------------------------
	draw(Canvas){
		// console.log(`draw crab: ${this.img.src}`);
		var can1 = Canvas.getContext("2d");
		can1.drawImage(this.img, this.x, this.y, this.width, this.height);
	}

	// ----------------------------------------------------
	chg_img()
	{
		this.img = this.imgs[this.img_num];
		var img_len = this.imgs.length -1;
		if (this.img_num == img_len)
			{this.img_num = 0;}
		else
			++this.img_num;
	}

	// --------------------------------------------------------
	
	move_left(non_play, Canvas)
	{
		var move = this.Collision_Left(non_play, Canvas);
		this.left = true;
		this.x -= move
		this.update_coord();
	}

	// -------------------------------------------------------
	move_right(non_play, Canvas)
	{
		var move = this.Collision_Right(non_play, Canvas);
		this.right = true;
		this.x += move;
		this.update_coord();
	}
	
	// ---------------------------------------------------------
	gravity (all_obj, Canvas){
		var move_amt = this.Collision_Down(all_obj, Canvas);	
		this.y += move_amt;
		if (move_amt > 0) {	 // jumping/ falling
			this.gravity_on = true;	
		} else if (move_amt == 0){ // landed on something
			this.gravity_on = false;
		}
		this.update_coord();
		// console.log(`gravity: ${this.gravity_on}`);
	}

	// -----------------------------------------------------
	hit(obj, dir)
	{
		if (obj.type == "player") {
			if (dir == "down"){
				// console.log(`Crab: ${obj.name} is hit from top`);
				// obj.is_hit();
			} else if (dir == "right"){
				// console.log(`Crab: ${obj.name} is hit from left`);
				obj.is_hit();
			} else if (dir == "left"){
				// console.log(`Crab: ${obj.name} is hit from right`);
				obj.is_hit();
			}
		}

	}

	// ---------------------------------------------
	is_hit()
	{
		// console.log(`crab: crab is hit`);
		this.active = false;
		this.play_death_sound();
	}

	// ----------------------------------------------------------
	restart() {
		this.active = true;
		this.health = this.health_max;
		this.x = this.start_x;
		this.y = this.start_y;
	}

	// --------------------------------------------------
	play_death_sound() {
		var new_sound = new Sound(this.puff_sound);
		new_sound.play();
	}



}

export {Crab};