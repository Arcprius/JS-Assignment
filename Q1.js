function digg(){
    let a=Number(prompt("Enter L: "));
    if (a===0 || a>1000000 || a<1){
        return
    }
    let b=Number(prompt("Enter R: "));
    if (b===0 || b>1000000 || b<1 or a>b){
        return
    }
    let c=Number(prompt("Enter K: "));
    if (c===0 || c>9 | c<2){
        return
    }
    let d=0;
    let e=0;
    let flag=0;
    let count=0;
    for (let i=a;i<=b;i++){
        flag=0;
        e=0;
        if(i%c===0){
            for (let j=i;j>0;j=Math.floor(j/10)){
                d=j%10;
                e+=d;
            }
            if (e<2){
                flag=1;
            }
            else{
                for (let r=2;r<=Math.sqrt(e);r++){
                    if (e%r===0){
                        flag=1;
                        break;
                    }
                }    
            if (flag===0){
                count+=1;
            }    
            } 
        }
    alert(count);    
    }        



