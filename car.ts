// 1️⃣ Définition de l'interface Vehicle
interface Vehicle {
  make: string;
  model: string;
  year: number;
  start(): void;
}

// 2️⃣ Implémentation de la classe Car
class Car implements Vehicle {
  make: string;
  model: string;
  year: number;

  constructor(make: string, model: string, year: number) {
    this.make = make;
    this.model = model;
    this.year = year;
  }

  // Méthode start
  start(): void {
    console.log("Moteur de voiture démarré 🚗");
  }
}

// 3️⃣ Création d’une instance et appel de la méthode
const myCar = new Car("Toyota", "Corolla", 2023);
console.log(`Marque: ${myCar.make}, Modèle: ${myCar.model}, Année: ${myCar.year}`);
myCar.start();
