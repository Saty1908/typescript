function addition (n1:number,n2:number,cb:(num:number)=>void){
    const result =n1+n2;
    cb(result);
    // console.log('result ='+result);
}
addition(10,90,(result)=>{console.log(result)});
