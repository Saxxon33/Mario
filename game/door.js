class Door
{
	constructor (x, y, w, h)
	{
		this.name = "door";
		this.type = "change";
		this.active = false; //display door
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
		this.hit(player);
	}

	// ---------------------------------------------------------
	draw (Canvas)
	{
		var can1 = Canvas.getContext("2d");
		can1.drawImage(this.img, this.x, this.y, this.width, this.height);
		
		// can1.strokeRect(this.x, this.y, this.width, this.height);

	}

	// ------------------------------------------------------------
	hit(play)
	{
		var is_hit = false;
		// left side 
		var play_rt = play.x + play.width;
		if (this.x == play_rt)
		{
			var play_y1 = play.y;
			var play_y2 = play.y + play.height;
			for (let y = play_y1; y <= play_y2; y++)
			{
				if (y > this.y && y < this.y + this.height)
					// console.log("hit left");
					is_hit = true;
			}
		}
		
		// right side
		var door_rt = this.x + this.width;
		if (door_rt == play.x)
		{
			var play_y1 = play.y;
			var play_y2 = play.y + play.height;
			for (let y = play_y1; y <= play_y2; y++)
			{
				if (y > this.y && y < this.y + this.height)
					// console.log("hit right");
					is_hit = true;
			}
		}

		//top 
		var play_bot = play.y + play.height;
		if (play_bot == this.y)
		{
			var play_x1 = play.x;
			var play_x2 = play.x + play.width;
			for (let x = play_x1; x <= play_x2; x++)
			{
				if (x > this.x && x < this.x + this.width)
					// console.log("hit top");
					is_hit = true;
			}
		}

		// bottom
		/*
		if (play.top == this.bot)
		{
			var play_x1 = play.x;
			var play_x2 = play.rt_side;
			for (let x = play_x1; x <= play_x2; x++)
			{
				if (x > this.x && x < this.x + this.width)
					console.log("hit bottom");
					is_hit = true;
			}
		}
		*/
		if (is_hit == true) {
			this.change = true;
		}
	}
}

export {Door};