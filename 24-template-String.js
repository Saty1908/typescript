function createEmail(FirstName, purchasePrice) {
    var shipping = 5.98;
    console.log("hii  ".concat(FirstName, ",THamksfor buying form us\n        Total : $").concat(purchasePrice, "\n        Shipping :$").concat(shipping, "\n        Grand total :$").concat(purchasePrice + shipping, ";"));
}
createEmail('abdul', 100);
