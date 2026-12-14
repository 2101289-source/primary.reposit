// Flappy Unicorns!
// Sophia
// Date Start: 12/3/26
// Date Finish: 

//This is my final project submission for CS30. It is a game just like flappy bird,
//but instead you are a unicorn!

let unicornImg;
let pipeImg;
let player;
let pipe;

async function setup() {
  createCanvas(windowWidth, windowHeight);
  unicornImg =  await loadImage("/assets/unicorn.png");

  pipeImg = await loadImage("assets/cloudpipe.png");


  player = new Unicorn(width/16, height/4, unicornImg);

  pipe = new Pipe(pipeImg);


 
}

function draw() {
  background("pink");
  noSmooth();
  player.glide();
  player.show();
  pipe.show()



}

function keyPressed(){ //up arrow or spacebar
  if(keyCode === 38 || key === ' '){ 
    player.flap();
  }
}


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
    if(this.y > height - 150){
      this.y = height - 150;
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



class Pipe{
  constructor(img){
    this.img = img;
    this.w = 500;
    this.h = 600;
    this.x = width - this.w;
    this.g = -300; // creates gap between cloud pipes

    this.vertical = random(-260, 210);
    //randomized vertical placement of cloud pipes
    
  }

  show(){

    //top pipe
    image(this.img, this.x, this.g + this.vertical,this.w, this.h);

    //bottom pipe
    image(this.img, this.x, (height - 250) + this.vertical, this.w, this.h);

    
  }
}

//progression updates: finally got the cloud pipes
//to stop floating and shrinking/expanding                                  
