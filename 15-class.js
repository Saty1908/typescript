var bird = /** @class */ (function () {
    function bird() {
        this.beak = 'BEAK';
        this.feather = 'FEATHER';
        this.leg = 'LEGS';
    }
    bird.prototype.fly = function () {
        console.log("i am fly....with my ".concat(this.beak, "and ").concat(this.feather));
    };
    bird.prototype.swim = function () {
        console.log("i can swim with my ".concat(this.beak, " and ").concat(this.leg));
    };
    return bird;
}());
var kol1 = new bird();
kol1.fly();
kol1.swim();
