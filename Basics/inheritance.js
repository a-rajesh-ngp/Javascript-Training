class Parent1 {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    printName() {
        console.log("The name is "+ this.name);
    }

    getName() {
        console.log("The namse is "+ this.name);
    }
}



class Child1 extends Parent1{ // js doesn't allow multiple inheritance.
    constructor(name, age, height, weight) {
        //if not mentioned super(), ReferenceError: Must call super constructor in derived class before accessing 'this' or returning from derived construct
        super(name, age);    
        this.height = height;
        this.weight = weight;
    }

    printName() {   //method overriding.
        console.log('Hi, '+this.name);
        super.printName();
    }

} 


const objChild1 = new Child1('arun',21, 175, 60);
objChild1.printName();
objChild1.getName();

const objParent1 = new Parent1('rajesh', 21);
objParent1.printName();


console.log(Parent1.prototype===Child1.__proto__)
console.log(Parent1.prototype)
console.log(Child1.__proto__)


// writing a fn inside class directly will be a property.
// when writing inside prototype of class will be method.

Object.setPrototypeOf(Child1, Parent1); // another way to inherit.