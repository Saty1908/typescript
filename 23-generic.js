function getArray(item) {
    return new Array().concat(item);
}
var myNumArr = getArray([10, 20, 30]);
console.log(myNumArr);
var myStrArr = getArray(['hello ', 'Satyam']);
console.log(myNumArr);
