class Postavke {

  constructor() {
    if (this instanceof Postavke) {
      throw new Error("Statička klasa nema instance!");
    }
  }

   /** @type {Rayman} */
  static rayman;

   /** @type {Kugla}*/ 
   static kugla1; 

   /** @type {Kugla} */
   static kugla2;

   /** @type {Kugla} */
   static kugla3;

   /** @type {Bodlje} */
  static bodlje;

 /** @type {Neprijatelj} */
 static lik2;

  /** @type {Neprijatelj} */
  static lik3;
 
   static random(min, max) {
     return Math.floor(Math.random() * (max - min)) + min;
    }

}