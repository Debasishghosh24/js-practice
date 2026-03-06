function oddNumber(num) {
    for(let i=1; i<num; i++) {
        if(num % 2 == 0)
            return false;
    }
    return num ;
}

for (let i=1; i< 30; i++) {
    if(oddNumber(i)){
        console.log(i);
    }
}