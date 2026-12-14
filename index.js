h=document.getElementById("score-home")
g=document.getElementById("score-guest")
let homescore=0
let guestscore=0
function plus_oneH()
{
    homescore+=1
    h.textContent=homescore
}   
function plus_twoH()
{
     homescore+=2
    h.textContent=homescore
}
   
function plus_threeH()
{
     homescore+=3
    h.textContent=homescore
}
function plus_oneG()
{
   guestscore+=1
    g.textContent=guestscore
}
function plus_twoG()
{
    guestscore+=2
    g.textContent=guestscore
}
function plus_threeG()
{
   guestscore+=3
    g.textContent=guestscore
}
function reset()
{
    homescore=0
    guestscore=0
    h.textContent=0
    g.textContent=0
}