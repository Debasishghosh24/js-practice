const arr1 = [1, 2, 3];

const arr2 = [...arr1, 4, 5, 6];

console.log(arr2);



const obj1 = { name: 'Debasish', };
const obj2 = { ...obj1, age: 21 };

console.log(obj2);






/// Rest Operator

function multiply(...numbers) {
    return numbers.reduce((acc, curr) => acc + curr);
}
console.log(multiply(1, 2, 3, 4)); 
