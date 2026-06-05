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

// što će se pokrenuti kad se klikne button Setup:
let btnSetupGame = document.getElementById("btnSetupGame");
btnSetupGame.addEventListener("click", setup);


/* let btnLevel=document.getElementById("btnLevel");
let nextlevel=new Event("nextlevel");
btnLevel.addEventListener("nextlevel",level)
btnLevel.hidden=true; */

function setup() {

  GAME.clearSprites();

  let odabrana = GAME.activeWorldMap.name;
  GameSettings.output(odabrana);

  switch (odabrana) {
    case "map":
      setupMap();
      break;
    case "mapa2":
      setupMap2();
      break;
    default:      
      throw "Ne postoji setup za " + GAME.activeWorldMap.name;
      break;
      
  }
  render_main();
}

/* LEVELS */
function setupMap() {
  GAME.clearSprites();
  GAME.activeWorldMap.setCollisions("Prolaz");
  
  Postavke.rayman=new Rayman(GAME.getSpriteLayer("Rayman"));
  GAME.addSprite(Postavke.rayman);

   Postavke.rayman.start();
     
  Postavke.kugla1 = new Kugla(GAME.getSpriteLayer("kugla1"));
  GAME.addSprite(Postavke.kugla1); 

  Postavke.kugla2 = new Kugla(GAME.getSpriteLayer("kugla2"));
  GAME.addSprite(Postavke.kugla2);

  Postavke.kugla3 = new Kugla(GAME.getSpriteLayer("kugla3"));
  GAME.addSprite(Postavke.kugla3);

  Postavke.bodlje = new Bodlje(GAME.getSpriteLayer("bodlje"));
  GAME.addSprite(Postavke.bodlje); 

  Postavke.lik2 = new Neprijatelj(GAME.getSpriteLayer("lik2"));
  GAME.addSprite(Postavke.lik2);
  Postavke.lik2.start();

  Postavke.lik3 = new Neprijatelj(GAME.getSpriteLayer("lik3"));
  GAME.addSprite(Postavke.lik3);
  Postavke.lik2.start();

}
function setupMap2() {
  GAME.clearSprites();
  GAME.activeWorldMap.setCollisions("prolaz");
  
  Postavke.rayman=new Rayman(GAME.getSpriteLayer("Rayman"));
  GAME.addSprite(Postavke.rayman);

  Postavke.rayman.start();
     
  Postavke.kugla1 = new Kugla(GAME.getSpriteLayer("kugla1"));
  GAME.addSprite(Postavke.kugla1); 

  Postavke.kugla2 = new Kugla(GAME.getSpriteLayer("kugla2"));
  GAME.addSprite(Postavke.kugla2);

  Postavke.kugla3 = new Kugla(GAME.getSpriteLayer("kugla3"));
  GAME.addSprite(Postavke.kugla3);

  Postavke.lik2 = new Neprijatelj(GAME.getSpriteLayer("lik2"));
  GAME.addSprite(Postavke.lik2);
  Postavke.lik2.start();

  Postavke.lik3 = new Neprijatelj(GAME.getSpriteLayer("lik3"));
  GAME.addSprite(Postavke.lik3);
  Postavke.lik2.start();

}