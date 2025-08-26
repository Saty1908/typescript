type num = number|string;
function square(n:num){
    if (typeof n === 'string'){
        n = parseInt(n);
    }
    return Math.pow(n,2);

}
console.log(square(3));
console.log(square("5"));