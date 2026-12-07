// LOcal Sotrage, CSS Centering, and Libraries
// Sophia
// 12/7/26

// "game" -> Bouncing ball 
//+1 point each time it hits a wall



let myBall;
let totalBounces = 0;

async function setup() {
  createCanvas(300, 300);
  myball = new Ball();
  textSize = 100;
  textAlighn(CENTER,CENTER);
  if(localStorage.getItem("bounces")=== null){
    localStorage.setItem("bounces", 0);
  }
  else{
    //localstorage ALWAYS stores as a string
    totalBounces = localStorage.getItem("bounces");
  }
}

function draw() {
  background(220);
  myBall.move();
  myBall.display();
}


class Ball{
  constructor(){
    this.pos = createVector(width/2, height/2);
    this.vel = createVector(x ,y);
  }
  display(){
    circle(this.pos.x, this.pos.y, 30);
  }


  move(){
    this.pos.add(this.vel); //compute new position
    if(this.vel.x < 0 || this.pos.x > width){
      this.vel.x *= -1;
      totalBounces ++;
      localStorage.setItem("bounces", totalBounces);
    }
    if(this.vel.y < 0 || this.pos.y > height){
      this.vel.y *= -1;
      totalBounces++;
      localStorage.setItem("bounces", totalBounces);

    }
  }



}
