var cats = ["Tabby", "Siamese" , "Persian"];
var dogs = ["Golden Retriever","pug","Schnauzer"];
// var animal = ["whale","giraffe",cats,"snaks",dogs,"coyote"];
//spread operator
 var animal = ["whale","giraffe",...cats,"snaks",...dogs,"coyote"];

console.log(animal);