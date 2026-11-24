class Lava
{
	constructor(x, y, w, canvas_height)
	{
		this.active = true;
		this.name = "lava";
		this.type = "trap";
		this.timer = 0;
		this.x = x;
		this.y = y;
		this.width = w;
		this.height = canvas_height - this.y;
		
		// collision variables
		this.top = this.y + this.height * (2/3); // able to go into lava
		this.bot = this.y + this.height;
		this.lt_side = this.x;
		this.rt_side = this.x + this.width;

		this.image1 = new Image();
		this.image1.src = "./img/lava1.png";
		this.image2 = new Image();
		this.image2.src = "./img/lava2.png";
		this.image3 = new Image();
		this.image3.src = "./img/lava3.png";
		this.img = this.image1;
	}

	// --------------------------------------------------------
	chg_img()
	{
		var choose = Math.floor(Math.random() * 3);
		switch(choose)
		{
			case 0:
				this.img = this.image1;
				break;
			case 1:
				this.img = this.image2;
				break;
			case 2:
				this.img = this.image3;
				break;
		}
	}
	
	// ---------------------------------------------------------------
	draw(Canvas)
	{
		var can1 = Canvas.getContext("2d");
		this.img_timer();
		can1.drawImage(this.img, this.x, this.y, this.width, this.height);
	}

	// -------------------------------------------------------------------
	control(play)
	{
		// console.log("mario bot " + play.bot);
		if (play.x >= this.x && play.rt_side <= this.rt_side)
		{
			
			if (play.bot >= this.top)
			{
				// console.log("mario bot " + play.bot);
				// console.log("lave: " + this.y);
				play.is_dead();
			}
		}
	}

	// -----------------------------------------------------
	img_timer(){
		++this.timer;
		if (this.timer == 10){
			this.chg_img();
			this.timer = 0;
		}
	}
}

export {Lava};