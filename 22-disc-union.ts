class PrinterFirst {
    pageOrientation :'landscape'
    printLandscape():void{
        console.log('print in landscape')
    }
}
class PrinterSecon {
    pageOrientation :'portrait'
    printPortrait():void{
        console.log('print in portrait')
    }
}
function print (pt:PrinterFirst|PrinterSecon):void{
   if(pt.pageOrientation === 'landscape'){
    pt.printLandscape();

   }  else if(pt.pageOrientation === 'portrait'){
    pt.printPortrait();

   }  else {
    let unknownPrinter = pt;
   }
}
let pt=  new PrinterFirst();
print (pt);
