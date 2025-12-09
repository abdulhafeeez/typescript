/*
let goods: string | null
let arr: string[]
arr =["rice", "beans"];
console.log(arr);
*/

interface Vehicle{
    make:string;
    model:string;
    year:number;
    start():void;
}

class Car implements Vehicle{
make:string;
model:string;
year:number;
constructor(make:string, model:string, year:number){
    this.make=make;
    this.model=model;
    this.year= year;
}
start():void{
    console.log("Car engine started")
}

}

const myCar = new Car("RANGE ROVER","VELAR", 2020)
myCar.start();
