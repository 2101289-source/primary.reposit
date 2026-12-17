// Flappy Unicorns!
// Sophia
// Date Start: 12/3/26
// Date Finish: 

//This is my final project submission for CS30. It is a game just like flappy bird,
//but instead you are a unicorn!



// ---------------- IMAGE VARIABLES ---------------
let unicornImg;
let pipeImg;
let player;
let pipe;

async function setup() {
  createCanvas(windowWidth, windowHeight);

//setting
  bgImg =  await loadImage("/assets/unicornworld.jpg");

  unicornImg =  await loadImage("/assets/unicorn.png");
  player = new Unicorn(width/16, height/4, unicornImg);

  pipeImg = await loadImage("assets/brightcloudpipe.png");
  pipe = new Pipe(pipeImg);
 
}

function draw() {
  background(bgImg);
  noSmooth();

  //pipe calls
  if(player.isStarted){ //clouds wont move til player moves
    pipe.move(); 
  }
  pipe.show();

  //player/unicorn calls
  player.glide();
  player.show();



}

//player movement with keys
function keyPressed(){ //up arrow or spacebar
  if(keyCode === 38 || key === ' '){ 
    player.flap();
  }
}

//player movement with LEFT mouse button
function mousePressed(){
  if(mouseButton.left){
    player.flap();
  }
  
}
// -------------- UNICORN CLASS ------------------

class Unicorn {
  constructor(x,y,img){
    this.x = x;
    this.y = y;
    this.img = img;

    this.speed = 0;
    this.gravity = 0.6;
    this.lift = -12;

    this.isStarted = false; //zero gravity for startup

  }

  flap(){ // pushes unicorn up to fly
    this.isStarted = true;
    this.speed = this.lift;

  }


  glide(){ // gravitational pull (fall)

    //run nothing until game starts
    if(!this.isStarted){
      return false;  
    }
    //movement
    this.speed += this.gravity;
    this.y += this.speed;


    //bottom boundary (die if touch ground)
    if(this.y > height - 100){
      this.y = height - 100;
      this.speed = 0;
    }


    //top boundary to prevent vanishing off screen
    if(this.y < 0){
      this.y = 0;
      this.speed = 0;
    }


  }

  show(){
    image(this.img, this.x, this.y, 120, 120);
  }


}


// ----------- PIPE CLASS -------------------

class Pipe{
  constructor(img){
    this.img = img;

    //sizing characteristcs
    this.w = 700;
    this.h = height;
    this.gap = -height/2; // creates gap between cloud pipes

    //spawn
    this.x = width; // absolute right edge
    
    this.xSpeed = 5; //horizontal panning speed
    this.vertical = random(-310, 210);
    //randomized vertical placement of cloud pipes
    
  }

  move(){
    this.x -= this.xSpeed;

    //wrap!
    if(this.x < - this.w){
      this.x = width;
      this.vertical = random(-310,210);
    }
  }

  show(){



    //top pipe
    image(this.img, this.x, this.gap + this.vertical,this.w, this.h);

    //bottom pipe
    image(this.img, this.x, (height-250) + this.vertical, this.w, this.h);

    
  }
}

//progression updates: // left mouse click
//triggers player movement, import
//and draw retry button