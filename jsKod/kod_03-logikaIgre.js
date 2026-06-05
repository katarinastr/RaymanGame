//#region okvir
/// <reference path="../otter/lib-00-GameSettings.js"/>
/// <reference path="../otter/lib-01-tiled.js"/>
/// <reference path="../otter/lib-02-sensing.js"/>
/// <reference path="../otter/lib-03-display.js"/>
/// <reference path="../otter/lib-04-engine.js"/>
/// <reference path="../otter/lib-05-game.js"/>
/// <reference path="../otter/lib-06-main.js"/>
//#endregion

/// <reference path="kod_01-likovi.js"/>
/// <reference path="kod_02-postavke.js"/>


function update_main() {

  if (GAME.activeWorldMap.name == "map")
    map();
    if (GAME.activeWorldMap.name == "mapa2")
    mapa2();
  GAME.update();

};
function map() {
  if (SENSING.right.active) {
    Postavke.rayman.moveRight(1);
  }
  if (SENSING.left.active) {
    Postavke.rayman.moveLeft();
  }
  
  if (SENSING.up.active) {
    Postavke.rayman.jump();
  }

  if(Postavke.rayman.touching(Postavke.kugla1)){
    Postavke.rayman.collect(Postavke.kugla1);
  
  } 

  if(Postavke.rayman.touching(Postavke.kugla2)){
    Postavke.rayman.collect(Postavke.kugla2);
  } 
  
  if(Postavke.rayman.touching(Postavke.kugla3)){
    Postavke.rayman.collect(Postavke.kugla3);
  } 
  if(Postavke.rayman.bodovi==30)
  {
    alert("Pobijedili ste");
    btnStop_click();
    console.log("BODOVI: "+Postavke.rayman.bodovi);
      
    
  }
  if(Postavke.rayman.touching(Postavke.bodlje)){
    Postavke.rayman.collect(Postavke.bodlje);
  } 

  if(Postavke.rayman.touching(Postavke.lik2)){
    Postavke.rayman.collect(Postavke.lik2);  
  } 

  if(Postavke.rayman.touching(Postavke.lik3)){
    Postavke.rayman.collect(Postavke.lik3);  
  } 
}
function mapa2() {
  if (SENSING.right.active) {
    Postavke.rayman.moveRight(2);
  }
  if (SENSING.left.active) {
    Postavke.rayman.moveLeft(2);
  }
  
  if (SENSING.up.active) {
    Postavke.rayman.jump();
  }

  if(Postavke.rayman.touching(Postavke.kugla1)){
    Postavke.rayman.collect(Postavke.kugla1);
  
  } 

  if(Postavke.rayman.touching(Postavke.kugla2)){
    Postavke.rayman.collect(Postavke.kugla2);
  } 
  
  if(Postavke.rayman.touching(Postavke.kugla3)){
    Postavke.rayman.collect(Postavke.kugla3);
  } 
  if(Postavke.rayman.bodovi==30)
  {
    //btnLevel.dispatchEvent(nextlevel);
    alert("Pobijedili ste");
    btnStop_click();
    console.log("BODOVI: "+Postavke.rayman.bodovi);
    
    
  }

  if(Postavke.rayman.touching(Postavke.lik2)){
    Postavke.rayman.collect(Postavke.lik2);  
  } 

  if(Postavke.rayman.touching(Postavke.lik3)){
    Postavke.rayman.collect(Postavke.lik3);  
  } 
}
