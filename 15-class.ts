 class bird {
    beak='BEAK';
    feather='FEATHER';
    leg='LEGS';

    fly(){
        console.log(`i am fly....with my ${this.beak}and ${this.feather}`)
    }
    swim(){
        console.log(`i can swim with my ${this.beak} and ${this.leg}`);
    }
 }
 let kol1 = new bird();
 kol1.fly();
 kol1.swim();