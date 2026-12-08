// Flappy Unicorns!
// Sophia
// Date Start: 12/3/26
// Date Finish: 

//This is my final project submission for CS30. It is a game just like flappy bird,
//but instead you are a unicorn!

let unicornImg;
let player;

async function setup() {
  createCanvas(windowWidth, windowHeight);
  unicornImg =  await loadImage("/assets/unicorn.png");


  player = new Unicorn(width/16, height/4, unicornImg);
 
}

function draw() {
  background("pink");
  noSmooth();
  player.glide();
  player.show();



}

function keyPressed(){
  if(keyCode === UP_ARROW || key === ' '){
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

  flap(){ // pushes character up
    this.isStarted = true;
    this.speed = this.lift;

  }


  glide(){ // gravitational pull (fall)

    //run nothing until game starts
    if(!this.isStarted){
      return;
    }

    this.speed += this.gravity;
    this.y += this.speed;


    //bottom boundary
    if(this.y > height - 250){
      this.y = height - 250;
      this.speed = 0;
    }


    //top boundary
    if(this.y < 0){
      this.y = 0;
      this.speed = 0;
    }


  }

  show(){
    image(this.img, this.x, this.y, 150, 150);
  }


}







//progression updates: character sucessfully imported
//and can move                                      
