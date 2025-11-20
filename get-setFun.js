class Person {
    constructor(name){
        this._name = name;
    }
    get name(){
        return this._name.toUpperCase();
    };
    set name(newName){
        this._name = newName;
        if(newName.length < 3){
            console.log("Name is too short !");
            return;
        }
    }
};
let p = new Person("Priti");
console.log(p.name);