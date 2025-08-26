var bird = /** @class */ (function () {
    function bird() {
        //data member = beak,feather,legs
        this.beak = 'This is my brak';
        this.feather = 'This is my feather';
        this.legs = 'This is my legs';
    }
    // member method = flying,swimming
    bird.prototype.flying = function () {
        console.log('i can fly');
    };
    bird.prototype.swimming = function () {
        console.log('i can swim....');
    };
    return bird;
}());
var sparrow = new bird();
console.log(sparrow.beak);
console.log(sparrow.feather);
console.log(sparrow.legs);
sparrow.swimming();
sparrow.flying();
