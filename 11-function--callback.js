function addition(n1, n2, cb) {
    var result = n1 + n2;
    cb(result);
    // console.log('result ='+result);
}
addition(10, 90, function (result) { console.log(result); });
