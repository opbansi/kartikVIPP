let seconds=20;
const timer=document.getElementById("timer");
const note=document.getElementById("timerNote");
function render(){
  timer.textContent="00:"+String(Math.max(seconds,0)).padStart(2,"0");
}
render();
const countdown=setInterval(()=>{
  seconds--;
  if(seconds<=0){
    seconds=0;
    clearInterval(countdown);
    note.textContent="Free join time is over. Register now before the next reset.";
  }
  render();
},1000);
