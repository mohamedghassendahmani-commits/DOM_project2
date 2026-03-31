//******* String Manipulation Functions *****
function reverseString(str) {
    return str.split('').reverse().join('');
}

function count(str){
    return str.length;

}

function capitilize(str){
    return str
    .split(' ')
    .map(word =>word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
}

const testString = "hello world";
console.log("Reversed:", reverseString(testString));
console.log("Character count:", count(testString));
console.log("Capitalized words:", capitilize(testString));


//*********** Array Functions **************

function findMax(arr){
    let max=arr[0];
    for(i=1;i<arr.length;i++){
        if (arr[i]>max){
            max=arr[i];
        }
    }
    
    return max;
}

function findMin(arr){
    let max=arr[0];
    for(i=1;i<arr.length;i++){
        if (arr[i]>max){
            max=arr[i];
        }
    }
    
    return max;
}

function sumOfarray(arr){
    let sum=0;
    for(let i=0;i<arr.length;i++){
        sum+=arr[i];
    }
    return sum
}

function filtred(arr, condition){
    let result=[];
    for(let i=0;i<arr.length;i++ )
        if (condition(arr[i])){
            result.push(arr[i]);
        }
        return result;
}


const numbers = [5, 2, 9, 1, 7];
console.log("\nArray:", numbers);
console.log("Maximum:", findMax(numbers));
console.log("Minimum:", findMin(numbers));
console.log("Sum:", sumOfarray(numbers));
const result = filtred(numbers, num => num > 4);
console.log(result);

//*******  Mathematical Functions *******

function factorial(number){
    if(number<0) return undefined;
    let result=1;
    for(let i=1;i<number;i++){
        result*=i;
    }
    return result
}

function isPrime(n){
    if (n<=1) return false;
    if (n===2) return true;
    if (n%2===0)return false;
    for(let i=3; i*i<=n;i+=2){
        if(n%i===0) return false;
    }
    return true;


}

function fibonacci(terms) {
    if (terms <= 0) return [];
    if (terms === 1) return [0];
    let sequence = [0, 1];
    for (let i = 2; i < terms; i++) {
        sequence.push(sequence[i - 1] + sequence[i - 2]);
    }
    return sequence;
}

console.log("Factorial of 5:", factorial(5));
console.log("Factorial of 0:", factorial(0));
console.log("Is 7 prime?", isPrime(7)); 
console.log("Is 10 prime?", isPrime(10));
console.log("Fibonacci (10 terms):", fibonacci(7));
