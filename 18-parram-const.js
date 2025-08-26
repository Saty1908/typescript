var Addition = /** @class */ (function () {
    function Addition() {
        this.a = 20;
        this.b = 10;
    }
    Addition.prototype.setadddata = function () {
        this.c = this.a + this.b;
    };
    Addition.prototype.setprint = function () {
        console.log(this.c);
    };
    return Addition;
}());
var Add = new Addition();
Add.setadddata();
Add.setprint();
