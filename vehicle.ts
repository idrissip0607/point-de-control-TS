// Définition de l'interface Vehicle
interface Vehicle {
  make: string; // Marque du véhicule
  model: string; // Modèle du véhicule
  year: number; // Année du véhicule

  // Méthode de démarrage
  start(): void;
}

// Implémentation de la classe Car qui implémente l'interface Vehicle
class Car implements Vehicle {
  make: string;
  model: string;
  year: number;

  // Constructeur qui initialise les propriétés
  constructor(make: string, model: string, year: number) {
    this.make = make;
    this.model = model;
    this.year = year;
  }

  // Implémentation de la méthode start
  start(): void {
    console.log("Moteur de la voiture démarré");
  }
}

// Création d'une instance de la classe Car
const myCar = new Car("Toyota", "Corolla", 2020);

// Appel de la méthode start sur l'instance
myCar.start();

// Affichage des propriétés de la voiture
console.log(`Marque: ${myCar.make}`);
console.log(`Modèle: ${myCar.model}`);
console.log(`Année: ${myCar.year}`);
