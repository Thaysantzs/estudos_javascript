function Person(name, last, age, eye){
    this.fristName = name;
    this.lastName = last;
    this.age = age;
    this.eyeColor = eye;
}

let me = new Person("Thiago", "Santiago", 20, "Castanho");

console.log("Meu nome é "+me.fristName+" "+me.lastName+", tenho "+me.age+" anos de idade e meus olhos são "+me.eyeColor);