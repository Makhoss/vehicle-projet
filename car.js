// 2️⃣ Implémentation de la classe Car
var Car = /** @class */ (function () {
    function Car(make, model, year) {
        this.make = make;
        this.model = model;
        this.year = year;
    }
    // Méthode start
    Car.prototype.start = function () {
        console.log("Moteur de voiture démarré 🚗");
    };
    return Car;
}());
// 3️⃣ Création d’une instance et appel de la méthode
var myCar = new Car("Toyota", "Corolla", 2023);
console.log("Marque: ".concat(myCar.make, ", Mod\u00E8le: ").concat(myCar.model, ", Ann\u00E9e: ").concat(myCar.year));
myCar.start();
