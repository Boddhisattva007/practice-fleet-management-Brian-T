/*
Instructions

Scenario
You’ve been hired to help a logistics company build a system to manage its fleet of
vehicles. The system should be able to:

1. Create individual vehicles with properties like type, make, model, year, and
mileage.

2. Add a method to update the mileage of a vehicle when it is used.

3. Add a method to display the details of the vehicle in a user-friendly format.

4. Instantiate multiple vehicles from the class and test your methods.

Tasks
1. Define the Vehicle Class:
○ The constructor should include properties: type, make, model, year,
and mileage.
○ Use default values for mileage (e.g., 0).

2. Add Methods:
○ drive(distance): Increases the vehicle’s mileage by the given
distance (in kilometers or miles).
○ getDetails(): Returns a formatted string describing the vehicle’s
details.

3. Create and Use Vehicle Objects:
○ Instantiate at least three vehicle objects with different properties (e.g.,
a car, a truck, and a motorcycle).
○ Use the drive method to simulate trips and update mileage.
○ Use the getDetails method to print each vehicle’s updated
information.

*/

class Vehicle {
    constructor(type, make, model, year, mileage = 0) {
        this.type = type;
        this.make = make;
        this.model = model;
        this.year = year;
        this.mileage = mileage;
    }

    drive(distance) {
        this.mileage += distance;
    }

    getDetails() {
        return `\nVehicle Details: \nType: ${this.type}, \nMake: ${this.make}, \nModel: ${this.model}, \nYear: ${this.year}, \nMileage: ${this.mileage}`;
    }
}

let car = new Vehicle("Car", "Lamborghini", "Diablo", 2000, 5000);
let truck = new Vehicle("Truck", "Ford", "F-150", 2015, 30000);
let motorcycle = new Vehicle("Motorcycle", "Harley-Davidson", "Street 750", 2018, 10000);

car.drive(150);
truck.drive(500);
motorcycle.drive(200);

console.log(car.getDetails());
console.log(truck.getDetails());
console.log(motorcycle.getDetails());

console.log("");