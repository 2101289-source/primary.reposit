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


  player = new Unicorn(0, height/4, unicornImg);
 
}

function draw() {
  background("pink");
  noSmooth();
  player.move();
  player.show();



}


class Unicorn {
  constructor(x,y,img){
    this.x = x;
    this.y = y;
    this.img = img;
    this.speed = 5;

  }

  move(){

    if(keyIsDowm(UP_ARROW)){
      this.y -= this.speed;
    }

  }

  show(){
    image(this.img, this.x, this.y, 250, 250);
  }


}







//progression updates: Were just gonna import
//a still sprite first before animating it so 
//we can get the needs done                                      
