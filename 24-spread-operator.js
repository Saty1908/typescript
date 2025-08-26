var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
var cats = ["Tabby", "Siamese", "Persian"];
var dogs = ["Golden Retriever", "pug", "Schnauzer"];
// var animal = ["whale","giraffe",cats,"snaks",dogs,"coyote"];
//spread operator
var animal = __spreadArray(__spreadArray(__spreadArray(__spreadArray(["whale", "giraffe"], cats, true), ["snaks"], false), dogs, true), ["coyote"], false);
console.log(animal);
