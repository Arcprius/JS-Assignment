function Mirr(){
    let a=Number(prompt("Enter N: "));
    if (a===0 || a>1000000 || a<1){
        return
    }
    let b=Number(prompt("Enter K: "));
    if (b===0 || b>9 || b<2){
        return
    }
    let c=0;
    let d=""
    for(let x=0;x<=100000;x++){
        d="";
        for(let i=(a+x);i>0;i=Math.floor((a+x)/10){
            c=i%10
            d+=String(c);
        }
        if ((String(a)+String(x))===d && (a+x)%b===0){
            alert(x);
            break;
        }
    alert("-1");    
    }    
    }
    
