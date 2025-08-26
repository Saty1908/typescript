interface Employee {
    type:"Employee",
    employeeCode:number,
    employeeName:string
}

interface Visitor {
    type:"Visitor",
    visiteCode :number ,
    visitName:string
}

interface Constractor {
    type:"Constructor",2
    constractorCode:number,
    constractor:string
}
type Person = Employee | Visitor |Constractor ;

function AllowRestrictedArea(person : Person):boolean{
    if(person.type =="Employee"){
        console.log("Allow to Employee:"+ person.employeeCode);
        return true;
    }
      if(person.type =="Visitor"){
        console.log(" Not Allow to Visitor:"+ person.visiteCode);
        return false;
    }
      if(person.type =="Constructor"){
        console.log("Allow to Constructor:"+ person.constractorCode);
        return false;
    }
}
let employee :Employee ={type:"Employee",employeeCode:1, name:'abdul'}
AllowRestrictedArea(employee);