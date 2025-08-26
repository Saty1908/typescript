function createEmail(FirstName , purchasePrice){
    var shipping =5.98;
    console.log(
        `hii  ${FirstName},THamksfor buying form us
        Total : $${purchasePrice}
        Shipping :$${shipping}
        Grand total :$${purchasePrice+shipping};`
    );

}
createEmail('abdul',100);