function fare(){
    let a=Number(prompt("Enter base: "));
    if (a===0 || a<1 || a>1000){
        return
    }
    let b=Number(prompt("Enter distance:  "));
    if (b===0 || b<0 || b>100 ){
        return
    }
    let c=Number(prompt("Enter minutesLate: "));
    if (c===0 || c<0 || c>120){
        return
    }
    let d=Number(prompt("Enter seed: "));
    if (d===0 || d<0 || d>9){
        return
    }
    let f = a+7*b;
    if (c>15){
        f+=20;
    }
    if (b>10){
        f= f+f/10;
    }    
    if (d%2!==0){
        f-=d;
    else{
        f+=d;
    }}
    let e= Math.round(f/5)*5;
    alert(e);
}
