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

function keyPressed(){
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
    if(this.y > height - 250){
      this.y = height - 250;
      this.speed = 0;
    }


    //top boundary to prevent vanishing off screen
    if(this.y < 0){
      this.y = 0;
      this.speed = 0;
    }


  }

  show(){
    image(this.img, this.x, this.y, 150, 150);
  }


}



class Pipe{
  constructor(img){
    this.img = img;
    this. w = 500; 
    this.height = 700;
    this.x = width - this.w; //spawn pipe at right edge


    this.gapSize = -120; //universal gapsize for all random spawn positions
    //a negative value is what pulls the clouds together!

    this.gapY = random(200, height-200); //random vertical placement


    //maximimum and minumum values so the pipes dont go
    //off screen

    // let minGapY = 200;
    // let maxGapY = height - 200;
    // this.gapyY = random(minGapY, maxGapY);
  }




  show(){
 
    let topAnchor = 150;
    let bottomAnchor = 150;
    
    let topPipeY = this.gapY - this.gapSize/2;
    image(this.img, this.x, -topAnchor, this.w, topPipeY + topAnchor);


    let bottomPipeY = this.gapY + this.gapSize/2;
    image(this.img, this.x, bottomPipeY + bottomAnchor, this.w, this.height);
  }
}

//progression updates: sucessful cloud pipe import                                    
