// Maps and Files
// Sophia
// 12/16/26
//Loading a file using maps, split/spread

let textFile;
let imgFile;
let rows, cols, colorMap;

async function loadAssets(){
  textFile =  await loadStrings("assets/info.txt");
  imgFile = await loadStrings("assets/image.txt");
  

}

async function setup() {
  createCanvas(windowWidth, windowHeight);
  await loadAssets();
  noLoop();

  //Construct a map of colours
  colorMap = new Map([
    ["b,", "black"],
    ["w",color(255)],
    ["r", "red"],
    ["l", "brown"],
    ["p", "purple"],

  ]);

  //Determine # of rows a columns
  row = imgFile.length;
  cols = imgFile[0].length;
}

function draw() {
  background(220);
  processText();
  drawImage();
}

function drawImage(){
  //read through text info
  //aand construct an image
  let piixelSize = 30;
  for(let y = 0; y<rows; y++){
    let currentRow = imgfile[y];
    for (let x = 0; x<cols; x++){
      let currentKey = currentRow[x];
      fill(colorMap.get(currentKey));
      square(x*pixelSize, y*pixelSize, pixelSize);
    }
  }
}
function processText(){
  //look at 3 different ways to split up
  //larger string into words or chars

  print("SPLIT() into words");
  let splitWords = textFile[0].split(" ");
  print(splitWords);

  print("SPLIT() into characters");
  let splitChars = textFile[1].split(" ");
  print(splitChars);


  print("SPREAD into characters");
  let spreadChars = [...textFile[2] ];
  print(spreadChars);
}