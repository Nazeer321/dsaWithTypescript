let palindrome=(n)=>{
    n=Math.abs(n)// for the negitive numbers purpose can you understand it ?
    let origina=n
    let rev=0
    while(n){
        let k=Math.floor(n%10)
        rev=(10*rev)+k
        n=Math.floor(n/10)
        console.log(n)

    }
    return rev==origina
}
console.log(palindrome(1))