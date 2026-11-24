import {Mario} from "./mario.js";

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
	}

	// -------------------------------------------------------
	move_right(non_play, Canvas)
	{
		var move = this.Collision_Right(non_play, Canvas);
		this.right = true;
		this.x += move;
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
	hit(obj)
	{
		/*
		console.log(`name: ${obj.x}`);
		if (obj.type == "player") {
			var hit = false;
			// var is_hit = false;
			// left side 

			if (this.x == play.rt_side)
			{
				var play_y1 = play.y;
				var play_y2 = play.y + play.height;
				for (let y = play_y1; y <= play_y2; y++)
				{
					if (y > this.y && y < this.y + this.height)
						// console.log("hit left");
						hit = true;
				}
			}
			
			// right side
			var crab_rt = this.x + this.width;
			if (crab_rt == play.x)
			{
				var play_y1 = play.y;
				var play_y2 = play.y + play.height;
				for (let y = play_y1; y <= play_y2; y++)
				{
					if (y > this.y && y < this.y + this.height)
						// console.log("hit right");
						hit = true;
				}
			}

			//top 
			/*
			var play_bot = play.y + play.height;
			if (play_bot == this.y)
			{
				var play_x1 = play.x;
				var play_x2 = play.x + play.width;
				for (let x = play_x1; x <= play_x2; x++)
				{
					if (x > this.x && x < this.x + this.width)
						// console.log("kill crab");
						is_hit = true;
				}
			}


			if (hit){
				play.is_hit();
			} 
			
			if (hit)
				play.is_hit();
		}
		*/
	}

	// ---------------------------------------------
	is_hit()
	{
		console.log(`crab is hit`);
		this.active = false;
	}


}

export {Crab};