// let data = [1, 2, 3, 4, 5];

// let dataLength = data.push(6); 

// console.log(data);
// console.log(dataLength);

function findNumber (arr, num) {
   if(!Array.isArray(arr))  {
       return 'array is not valid';
   }
    if(typeof num !== 'number') {
        return 'not a valid number'
    }

    if(arr.length === 0) {
        return 'this is an empty array'
    }

    let indexArr = [];

    for (let i=0; i<=arr.length -1; i++) {
        if (arr[i] === num) {
            indexArr.push(i);
        }
    }

    return indexArr.length === 0 ? -1 : indexArr;
}
console.log(findNumber([1,2,3,4,3,4,3,4,3,4,5], "4"))







