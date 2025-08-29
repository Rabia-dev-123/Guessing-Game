let maximum = parseInt(prompt("Enter the maximum num"));
while(!maximum){
   maximum= prompt("Enter a valid no");
}
let targetNum = Math.floor(Math.random()*maximum)+1;
let guess = prompt("Enter your first guess (q for Quit Game)");
let attempt = 1;
while(parseInt(guess)!==targetNum){
    if(guess === 'q') break;
    
       guess= parseInt(guess);
    if(guess>targetNum){
      guess=  prompt("Too high");
        attempt++;
    }else if(guess<targetNum){
       guess= prompt("Too low");
        attempt++;
    }else{
        guess=prompt("Invalid Number");
    }
}
if(guess==='q'){
    console.log("OK! You Quit.");
}else{
    console.log("You Win!");
    console.log(`You got ${attempt} for correct guess.`)
}