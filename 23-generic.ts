function getArray<T>(item:T[]):T[] {
return new Array <T>().concat(item);
}
let myNumArr = getArray<number>([10,20,30]);

console.log(myNumArr);
let myStrArr = getArray<string>(['hello ','Satyam'])

console.log(myNumArr); 