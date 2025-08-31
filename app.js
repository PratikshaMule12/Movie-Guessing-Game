let movie=prompt("my favourite movie is :")
let guess =prompt("guess my favourite movie: ");

while  (guess!=movie)  {
    if(guess== "quit"){
        console.log("You Quit");
        break;
    }
    console.log("wrong");
    guess= prompt("wrong guess please try again:");
}
if(guess==movie){
    console.log("congratulations you are correct");
}