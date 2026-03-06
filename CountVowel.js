function countVowels(str) {
  let vowels = ["a", "e", "o", "i", " u"];
  let counter = 0;
  for(let i = 0; i < str.length; i ++){
    if(str.includes(vowels[i])){
       counter++
       }
  }
  return counter
}
console.log(countVowels("Celebration"))

console.log(countVowels("Palm"));

console.log(countVowels("Debasish Ghosh"));