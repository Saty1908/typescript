class bird {
    //data member = beak,feather,legs
    beak:string ='This is my brak';
    feather:string = 'This is my feather';
    legs:string = 'This is my legs'

    // member method = flying,swimming

    flying(){
        console.log('i can fly');
    }
    swimming(){
        console.log('i can swim....');
    }
}
    let sparrow = new bird ();
    console.log(sparrow.beak);
    console.log(sparrow.feather);
    console.log(sparrow.legs);

    sparrow.swimming();
    sparrow.flying();