function skip(){
    let a=Number(prompt("Enter N: "));
    if (a===0 || a>1000000 || a<1){
        return
    }
    let b=Number(prompt("Enter seed: "));
    if (b===0 || b>0 || b<2){
        return
    }
    let s=0;
    let m;
    for(m=1;m<=a:m++){
        if (m%(b+2)===0){
            continue;
        }
        else{
            s+=m;
        }
        if (s>=a){
            break;
        }
    }
    alert(m +" "+s);

