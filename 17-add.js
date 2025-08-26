var Addition = /** @class */ (function () {
    function Addition() {
    }
    Addition.prototype.setdata = function () {
        this.a = 8;
        this.b = 2;
    };
    Addition.prototype.setadddata = function () {
        this.c = this.a + this.b;
    };
    Addition.prototype.setprintdata = function () {
        console.log(this.c);
    };
    return Addition;
}());
var add = new Addition();
add.setdata();
add.setadddata();
add.setprintdata();
