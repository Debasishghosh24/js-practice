function charCount(char, str) {
    let count = 0;

    for (let i = 0; i < str.length; i++) {
        if (str[i] === char) {
            count++;
        }
    }

    return count;
}

console.log(charCount("a", "edabit"));              
console.log(charCount("c", "Chamber of secrets")); 
console.log(charCount("b", "big fat bubble"));      