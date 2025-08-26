var PrinterFirst = /** @class */ (function () {
    function PrinterFirst() {
    }
    PrinterFirst.prototype.printLandscape = function () {
        console.log('print in landscape');
    };
    return PrinterFirst;
}());
var PrinterSecon = /** @class */ (function () {
    function PrinterSecon() {
    }
    PrinterSecon.prototype.printPortrait = function () {
        console.log('print in portrait');
    };
    return PrinterSecon;
}());
function print(pt) {
    if (pt.pageOrientation === 'landscape') {
        pt.printLandscape();
    }
    else if (pt.pageOrientation === 'portrait') {
        pt.printPortrait();
    }
    else {
        var unknownPrinter = pt;
    }
}
var pt = new PrinterFirst();
print(pt);
