import {Mario} from "./mario.js";

class Kuppa extends Mario
{
	constructor(x, y, canvas) 
	{
		super(x, y, canvas);
		
		this.x = x;
		this.y = y;

		this.name = "Kuppa";
		this.type = "enemy";
		this.width = 100;
		this.height = 150;

		this.top = this.y;
		this.bot = this.y + this.height;
		this.lt_side = this.x;
		this.rt_side = this.x + this.width;

		// Images
		this.rt_num = 0;
		this.lt_num = 0;
		this.img_dir = "./img/Kuppa";
		this.normal_img = new Image();
		this.normal_img.src = this.img_dir + '/Kuppa_center.png';
		this.img = this.normal_img;
		
		this.walk_rt1 = new Image();
		this.walk_rt1.src = this.img_dir + '/Kuppa_rt1.png';
		this.walk_rt2 = new Image();
		this.walk_rt2.src = this.img_dir +'/Kuppa_rt2.png';
		this.walk_rt = [this.walk_rt1, this.walk_rt2];	
		
		this.walk_lt1 = new Image();
		this.walk_lt1.src = this.img_dir + '/Kuppa_lt1.png';
		this.walk_lt2 = new Image();
		this.walk_lt2.src = this.img_dir + '/Kuppa_lt2.png';
		this.walk_lt = [this.walk_lt1, this.walk_lt2];
		
		this.jump_rt = new Image();
		this.jump_rt.src = this.img_dir + "/Kuppa_rt2.png";
		this.jump_lt = new Image();
		this.jump_lt.src = this.img_dir + "/Kuppa_lt2.png";
		this.jump_cen = new Image();
		this.jump_cen.src = this.img_dir + "/Kuppa_center.png";
	
		this.face_rt = false;
		this.jump = false;
		this.task_cnt = 0;
		this.task = 0;
		this.damage = false;
		this.damage_cnt = 0;

		// health
		this.active = true;
		this.health = 3;
		this.health_max = 3;
		this.start_x = this.x;
		this.start_y = this.y;

		// sound
		this.puff_sound = './sound/puff.mp3';
	}

	// ---------------------------------------------------------------------------
	control(non_play, play, Canvas)
	{
		if (this.active)
		{
			this.gravity(non_play, Canvas);
			this.hit(play);
			this.turn_face(play);

				if (this.task_cnt == 0)
				{
					this.task = Math.floor(Math.random() * 5);
				}
			
				//non_play.push(play);
				switch (this.task)
				{
					case 0:
						// console.log("crab 0");
						this.move_right(non_play, Canvas);
						++this.task_cnt;
						break;
					case 1:
						// console.log("crab 1");
						this.move_left(non_play, Canvas);
						++this.task_cnt;
						break;
					case 2:
						if (this.face_rt == true){
							this.right = true;
							this.move_jump(non_play, Canvas);
							this.right = false;
						} else {
							this.left = true;
							this.move_jump(non_play, Canvas);
							this.left = false;
						}
						this.task_cnt = 4;
						break;
					case 3:
						++this.task_cnt;
						break;
					case 4:
						++this.task_cnt;
						break;
				}
				if (this.task_cnt == 4)
				{
					this.task_cnt = 0;
				}
		}
	}

	// --------------------------------------------------
	turn_face(play) {
		if (play.x <= this.x){
			this.chg_image ("left");
			this.face_rt = false;
		} else if (play.x >= this.x) {
			this.chg_image ("right");
			this.face_rt = false;
		}
	}

	// -----------------------------------------------------
	hit(obj, dir) {
		if (obj.type == "player") {
			if (dir == "down"){
				obj.is_hit();
			} else if (dir == "right"){
				obj.is_hit();
			} else if (dir == "left"){
				obj.is_hit();
			}
		}
	}

	// ---------------------------------------------
	is_hit() {
		if (this.health > 0 && this.damage == false) {
			this.health -= 1;
			this.damage = true;
			// console.log("Mario hit: " + this.health);
		} 

		if (this.health == 0) {
			this.active = false;
			this.play_death_sound();
		}

		if (this.damage) {
			++this.damage_cnt;
		}

		if (this.damage_cnt == 4) {
			this.damage_cnt = 0;
			this.damage = false;
		}
	}

	// -----------------------------------------------------------------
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

export {Kuppa};