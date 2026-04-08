function roll(){
    let a=Number(prompt("Enter N: "));
    if (a===0 || a>1000000 || a<1){
        return
    }
    let b=Number(prompt("Enter Seed: "));
    if (b===0 || b>9 || b<0){
        return
    }
    for(let i=0;i<3;i++){
        if (a%2===0){
            a=a/2+b;
        }
        else{
            a=a*3-b;
        }
    let c=Math.floor(a/10);
    let d=c%10;    
    if (a>=100 && a<=999 && d===b){
        alert("Yes "+a);
    }
    else{
        alert("No "+a)
    }        
    }

