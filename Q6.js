function judge(){
    let a=Number(prompt("Enter no. of correct answers: "));
    if (a===0 || a<0 || a>100){
        return
    }
    let b=Number(prompt("Enter no. of partially correct answers:  "));
    if (b===0 || b<0 || b>100){
        return
    }
    let c=Number(prompt("Enter no. of wromg answers: "));
    if (c===0 || c<0 || c>100){
        return
    }
    let s= 3a+b-2c;
    if (s<0){
        s=0;
    }
    if ((a+b+c)>50){
        s-=10;
    }
    if (s>=60){
        alert(s+ " Pass");
    else{
        alert(s+ " Fail");
    }}
    }    