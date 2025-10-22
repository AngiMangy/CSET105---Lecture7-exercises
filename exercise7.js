// Exercise One
    let car = {
        make: `Ford`,
        model: `Ranger`,
        year: 2007,
        color: `Blue`,
        start: function(){
            console.log(`The car has started`)
        }
    }
    console.log(car)
    car.start()

// Exercise Two
    let person = {
        firstName: `John`,
        lastName: `Doe`,
        age: 25,
        city: `lancaster`
    };
    console.log(person.firstName + ` ` + person.lastName)
    console.log(person[`firstName`] + ` ` + person[`lastName`])
    person.age = 30
    console.log(person.age)
    person.occupation = `student`
    console.log(person.occupation)
    person.greet = function() {
        console.log(`Hi, my name is ${this.firstName} ${this.lastName} and I am ${30} years old.`)
    }
    person.greet()

// Exercise Three
    let student = {
        name: {
            first: `John`,
            last: `Doe`,
        },
        age: 20,
        courses: [`BUSN`, `CSET`, `ENGL`],
        printInfo: function() {
            console.log(student.name.first + ` ` +  student.name.last + ` ` + student.courses)
        }
    }
    student.printInfo()

// Exercise Four
    let laptop = `{"type":"Microsoft","model":"Chromebook"}`
    let laptopObject = JSON.parse(laptop)
    laptop.price = 1200
    let lapStr =  JSON.stringify(laptopObject)
    console.log(lapStr)

// Exercise Five
class Person {
    constructor(name, age){
        this.name = name
        this.age = age
    }
    introduce() {
        console.log(`Hi, I'm ${this.name} and I am ${this.age} years old`)
    }
}
let person1 = new Person("Jack", 20)
person1.introduce()
let person2 = new Person("Angi", 21)
person2.introduce()

// Exercise Six
Person.prototype.birthday = function (){
    this.age += 1
    console.log(`Happy Birthday, ${this.name}. You are now ${this.age} years old.`)
};
person1.birthday()

// Exercise Seven
class BankAccount {
    constructor(owner, balance){
        this.owner = owner
        this.balance = balance
    };
    deposit(amount) {
        this.balance = this.balance + amount
        console.log(`${this.owner}, you have deposited $${amount}`)
    }
    withdraw(amount) {
        this.balance = this.balance - amount
        console.log(`${this.owner}, you have withdrawn $${amount}`)
    }
    displayBalance() {
        console.log(`Hello ${this.owner}, your current balance is $${this.balance}`)
    }
}
let telosAccount = new BankAccount("Telos", 2500)
telosAccount.deposit(500)
telosAccount.withdraw(250)
telosAccount.displayBalance()

// Exercise Eight
class Animal {
    constructor(name, sound){
        this.name = name
        this.sound = sound
    }
    makeSound() {
        console.log(`${this.name} says ${this.sound}`)
    }
}
let dog = new Animal("dog", "bark")
dog.makeSound()
let cat = new Animal("cat", "meow")
cat.makeSound()