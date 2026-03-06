function primeNumber(num) {
    for (let i=2; i<num; i++) {
        if (num % 2 == 0)
            return false;
    }
    return num > 1;
}

for(let i=2; i<20; i++) {
    if(primeNumber(i)) {
        console.log(i);
    }
}