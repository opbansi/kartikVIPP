const stars=document.getElementById("stars");
for(let i=0;i<90;i++){
  const e=document.createElement("span");
  e.className=i%13===0?"spark":"star";
  if(i%17===0)e.classList.add("gold");
  e.style.left=Math.random()*100+"%";
  e.style.top=Math.random()*100+"%";
  e.style.setProperty("--t",(2+Math.random()*4)+"s");
  e.style.setProperty("--d",(-Math.random()*5)+"s");
  stars.appendChild(e);
}
