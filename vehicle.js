// Implémentation de la classe Car qui implémente l'interface Vehicle
var Car = /** @class */ (function () {
    // Constructeur qui initialise les propriétés
    function Car(make, model, year) {
        this.make = make;
        this.model = model;
        this.year = year;
    }
    // Implémentation de la méthode start
    Car.prototype.start = function () {
        console.log("Moteur de la voiture démarré");
    };
    return Car;
}());
// Création d'une instance de la classe Car
var myCar = new Car("Toyota", "Corolla", 2020);
// Appel de la méthode start sur l'instance
myCar.start();
// Affichage des propriétés de la voiture
console.log("Marque: ".concat(myCar.make));
console.log("Mod\u00E8le: ".concat(myCar.model));
console.log("Ann\u00E9e: ".concat(myCar.year));
