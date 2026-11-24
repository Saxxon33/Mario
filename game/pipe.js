class Pipe
{
	constructor(x, y, dir, canvas_height, canvas_width)
	{

		this.active = true;
		this.name = "pipe";
		this.type = "object";
		this.dir = dir;
		this.x = x;
		this.y = y;

		this.width;
		this.height;
		this.cap_width = 120; //width of end
		this.cap_height = 50;
		this.pipe_width = 100; 
		this.pipe_height = 50;
		this.length;
		this.num_pipe_seg;
				
		// collision 
		this.bot; 
		this.top;
		this.lt_side;
		this.rt_side;

		// images
		this.pipe_end = new Image();
		this.pipe_end.src = "./img/pipe_end.png";
		this.img_pipe = new Image();
		this.img_pipe.src = "./img/pipe.png";

		if (this.dir == "up"){
			this.Set_Pipe_Up(canvas_height); // pipe opens at teh top
		} else if (this.dir == "down") {
			this.Set_Pipe_Down(); // pipe opens at bottom
		}

	}

	// ----------------------------------------------------
	draw(Canvas){
		if (this.dir == "up"){
			this.Draw_Pipe_Up(Canvas);
		} else if (this.dir == "down") {
			this.Draw_Pipe_Down(Canvas);
		}
	}

	// ------------------------------------------------------
	Set_Pipe_Up (ch)
	{
		// Pipe opens at top
		this.length =  ch - this.y; // total length
		var pipe_length = this.length - this.cap_height; //length minus cap

		// Set variables for collisions
		this.width = this.cap_width;
		this.height = this.length;
		this.top = this.y;
		this.bot = ch;
		this.rt_side = this.x + this.cap_width;
		this.lt_side = this.x;
		
		
		this.num_pipe_seg = pipe_length/ 50 + 1;
	}

	// -------------------------------------------------------------
	Draw_Pipe_Up (Canvas) {
		var can1 = Canvas.getContext("2d");
		can1.drawImage(this.pipe_end, this.x, this.y, this.cap_width, this.cap_height);
		var x_pos = this.x + 10;
		var y_pos = this.y + 50;
		
		for (let y = 0; y <= this.num_pipe_seg; y++)
		{
			can1.drawImage(this.img_pipe, x_pos, y_pos, 100, 50);
			y_pos += 50;
		}
		// can1.strokeRect(this.x, this.y, this.cap_width, this.length);

	}

	// ----------------------------------------------------------------
	Set_Pipe_Down (Canvas)
	{
		// pipe opens at bottom
		this.length =  this.y + this.cap_width;	// total length
		var pipe_length =  this.y; // length of pipe (without end)
		
		// Set variables for collisions
		this.width = this.cap_width;
		this.height = this.length;
		this.top = 0;
		this.bot = pipe_length;
		this.rt_side = this.y + this.cap_width;
		this.lt_side = this.y;

		this.num_pipe_seg = pipe_length / 50 + 1;
		// console.log(`pipe seg: ${this.num_pipe_seg}`);
	}

	// ---------------------------------------------------------
	Draw_Pipe_Down(Canvas) {
		// Draw Pipe Cap
		var can1 = Canvas.getContext("2d");
		can1.drawImage(this.pipe_end, this.x, this.y, this.cap_width, this.cap_height);

		var x_pos = this.x + 10;
		var y_pos = this.y - 50;
		
		// console.log(`${this.num_pipe_seg}`);
		for (let y = 0; y <= this.num_pipe_seg; y++)
		{
			can1.drawImage(this.img_pipe, x_pos, y_pos, 100, 50);
			y_pos -= 50;
		}
	}


}

export {Pipe}