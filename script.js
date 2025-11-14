//1.comapare object constructor and class
//object constructor
function PersonOC(name, age){
    this.name = name;
    this.age = age;
}
const Person1 = new PersonOC("Nasrin", 24);
console.log(Person1);

//class constructor
class PersonCC {
    constructor(name, age){
        this.name = name;
        this.age = age;
    }
}
const Person2 = new PersonCC("Thaiba", 24);
console.log(Person2)

//2.getters and setters
//getter - method, retrieve a property value
//setter - method, set or update a property value
//# - work within class 
// class personName {
//     #name;
//     constructor(name){
//         this.#name = name;
//     }
//     get name(){
//         return this.#name.toUpperCase();
//     }
//     set name(newName){
//         return this.#name = newName;
//     }
// }
// const Person3 = new personName("nasrin");
// console.log(Person3.name);
// Person3.name = "Bob";
// console.log(Person3.name);
//console.log(Person3.#name); //show error

//_ - qccess from outside the class
class personName {
    constructor(name){
        this._name = name;
    }
    get name(){
        return this._name.toUpperCase();
    }
    set name(newName){
        return this._name = newName;
    }
}
const Person3 = new personName("nasrin");
console.log(Person3.name);
Person3.name = "Bob";
console.log(Person3.name);
console.log(Person3._name); 

//Inheritance - It allows one class to extend another
class Animal {
    constructor(animalName){
        this.animalName = animalName
    }
    run(){
        console.log(`${this.animalName} runs fastly!`)
    }
}

class rabbit extends Animal {
    constructor(animalName){
       super(animalName)
    }
    eat(){
        console.log(`${this.animalName} eats a vegetable`)
    }
}

const animal = new rabbit("Chettah");
animal.run();
const animal1 = new Animal("rabbit");
//animal1.eat(); shows error because parent class not has that method
animal1.run();

//private # using constructor
// class Bankaccount {
//     #balance = 0;

//     constructor(depamount){
//         this.#balance += depamount
//     }

//     #interestCalculate(){
//         return this.#balance * 0.03;
//     }

//     getBalance(){
//         return this.#balance + this.#interestCalculate();
//     }
// }
// const Account = new Bankaccount(1000);
// console.log(Account.getBalance());
//# without constructor
class Bankaccount {
    #balance = 0;

    deposite(amount){
        this.#balance += amount
    }

    #interestCalculate(){
        return this.#balance * 0.03;
    }

    getBalance(){
        return this.#balance + this.#interestCalculate();
    }
}
const Account = new Bankaccount();
Account.deposite(1000);
console.log(Account.getBalance());

//static properties
class MathUtils {
  static PI = 3.14;

  static add(a, b) {
    return a + b;
  }
}

console.log(MathUtils.PI); // 3.14
console.log(MathUtils.add(5, 10)); // 15