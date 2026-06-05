//#region okvir
/// <reference path="../otter/lib-00-GameSettings.js"/>
/// <reference path="../otter/lib-01-tiled.js"/>
/// <reference path="../otter/lib-02-sensing.js"/>
/// <reference path="../otter/lib-03-display.js"/>
/// <reference path="../otter/lib-04-engine.js"/>
/// <reference path="../otter/lib-05-game.js"/>
/// <reference path="../otter/lib-06-main.js"/>
//#endregion

class Lik extends Sprite {
  constructor(x, y) {
    super(x + 4, y + 4, 64 - 8, 64 - 8);
    if (this.constructor==Lik) {
      throw new Error("Apstraktna klasa se ne može instancirati!");
    }
  }

  jump(h = 50) {

    if (!this.jumping) {

      this.jumping = true;
      this.velocity_y -= h;

    }
  }

}
class Rayman extends Lik {
  #zivoti;
  constructor(layer) {
    super(0, 0);

    this.frame_sets = {
      "up": [1],
      "walk-up": [1],
      "right": [1],
      "walk-right": [1],
      "down": [1],
      "walk-down": [1],
      "left": [1],
      "walk-left": [1]
    };

    this.layer=layer;
    this.visible=true;
    this.bodovi=0;
    this.#zivoti=3;
  }
get zivoti()
{
  return this.#zivoti;
}
set zivoti(z)
{
  if(z<0)
  {
    this.#zivoti=0;
    alert("Izgubili ste");
    btnStop_click();
    
  }
  else{
    this.#zivoti=z;
  }
}
     moveRight() {
      let a=arguments.length;
      switch(a)
      {
        case 0:
          super.moveRight();
          break;
        case 1:
          let b=arguments[0];
          this.direction=90;
          this.velocity_x+=b;
          break;
        default:
          break;
      }
       }
    
       moveLeft() {
         this.direction = 270;
         this.velocity_x -= 1.5;
       }
       start(){
        this.x=0;
        this.y=6*64;
      } 
    
      collect(c){
        
        console.log(c.getType());
        if(c.getType()=="Kugla"){
          c.visible=false;
          this.bodovi+=c.value;
        
        } 
        if(c.getType()=="Bodlje")
        {
          this.zivoti-=1;
          c.start();
        }

        if(c.getType()=="Neprijatelj")
        {
          this.zivoti-=1;
          c.start();
          console.log("zivoti"+ this.zivoti);

        }
      
             
    }

}
class Collectable extends Item {
  constructor(layer) {
    super(layer);
    if (this.constructor == Collectable) {
      throw new Error("Apstraktna klasa se ne može instancirati");
    }
  }
  start(){
    this.x=Postavke.random(0,19*64);
    this.y=6*64;
  } 

  getType() {
    return this.constructor.name;
  }

}
 class Kugla extends Collectable {

  constructor(layer) {
    super(layer);
    this.value = 10;
    super.bodovi+=10;
    this.visible=true;
  }
  
  start()
  {
    this.x=Postavke.random(0,32*64);
    this.y=0;
  }

} 

 class Bodlje extends Collectable{
  constructor(layer) {
    super(layer);
    this.visible=true;

  }
   
}
class Neprijatelj extends Collectable {
 
  constructor(layer) {
    super(layer);
    this.value = 10;
    super.bodovi-=10;
    this.visible=true;
}
}

