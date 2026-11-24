class Door
{
	constructor (x, y, w, h)
	{
		this.name = "door";
		this.type = "change";
		this.active = true; // for collisions
		this.draw_door = false; // draw door
		this.draw_rect = false; // display rectangle for placement
		this.x = x;
		this.y = y;
		this.width = w;
		this.height = h;

		// collisions varialbes
		this.top = this.y;
		this.bot = this.y + this.height;
		this.lt_side = this.x;
		this.rt_side = this.x + this.width;

		this.change = false;
		this.next = null;

		// Image
		this.img = new Image();
		this.img.src = "./img/mario_door.png";
	}

	// ---------------------------------------------------------------
	control (player)
	{
		this.is_hit(player);
	}

	// ---------------------------------------------------------
	draw (Canvas)
	{
		if (this.draw_door == true) {
			var can1 = Canvas.getContext("2d");
			can1.drawImage(this.img, this.x, this.y, this.width, this.height);
		} else if (this.draw_rect == true) {
			var can1 = Canvas.getContext("2d");
			can1.strokeRect(this.x, this.y, this.width, this.height);
		}
	}

	// ------------------------------------------------------------
	is_hit(play)
	{
		var is_hit = false;
		// left side 
		if (this.x == play.rt_side)
		{
			for (let y = play.top; y <= play.bot; y++)
			{
				if (y > this.top && y < this.bot)
					// console.log("hit left");
					is_hit = true;
			}
		}
		
		// right side
		if (this.rt_side == play.lt_side)
		{
			for (let y = play.top; y <= play.bot; y++)
			{
				if (y > this.top && y < this.bot)
					// console.log("hit right");
					is_hit = true;
			}
		}

		//top 

		if (play.bot == this.top)
		{
			var play_x1 = play.lt_side;
			var play_x2 = play.rt_side;
			for (let x = play_x1; x <= play_x2; x++)
			{
				if (x > this.lt_side && x < this.rt_side)
					// console.log("hit top");
					is_hit = true;
			}
		}

		if (is_hit == true) {
			this.change = true;
		}
	}
}

export {Door};