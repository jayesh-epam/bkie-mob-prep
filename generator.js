function* generateNumbers(n){
    for(let i=1; i<=n; i++){
        yield i
    }
}

const generator = generateNumbers(10);

console.log(generator.next());
// { value: 1, done: false }

console.log(generator.next());
// { value: 2, done: false }

console.log(generator.next());
// { value: 3, done: false }

console.log([...generateNumbers(10)]);
// [1, 2, 3, 4, 5]

