class Addition{
    a:number
    b:number
    c:number

    setdata (){
        this.a = 8;
       this. b = 2;
    }
    setadddata(){
        this.c = this.a+this.b;
    }
    setprintdata (){
        console.log(this.c);
    }
}
let add = new Addition();
add.setdata();
add.setadddata();
add.setprintdata();