// function outerFunction() {
//     let outerVariable = 'I am from the outer function';

//     function innerFunction() {
//         console.log(outerVariable); // Accessing the outer variable
//     }

//     return innerFunction; // Returning the inner function
// }

// const closureFunction = outerFunction(); // Calling the outer function and getting the inner function
// closureFunction(); // Calling the inner function, which has access to the outer variable





function outerFunction(outerVariable) {
    return function innerFunction(innerVariable) {
        console.log(`outer: ${outerVariable}, Inner: ${innerVariable}`); // Accessing the outer variable
    };
}

const newFunction = outerFunction("Hello");
newFunction("World"); // Calling the inner function, which has access to the outer variable

