class Addition {
    a:number
    b:number
    c:number

    constructor(){
        this.a = 20;
        this.b = 10;
    }
    setadddata(){
        this.c = this.a + this.b;
    }
    setprint(){
        console.log(this.c)
    }
}
let Add = new Addition();
Add.setadddata();
Add.setprint();