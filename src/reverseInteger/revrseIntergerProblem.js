// leetcode 7 problem solving ;

// Code


// Testcase
// Testcase
// Test Result
// 7. Reverse Integer
// Solved
// Medium
// Topics
// premium lock icon
// Companies
// Given a signed 32-bit integer x, return x with its digits reversed. If reversing x causes the value to go outside the signed 32-bit integer range [-231, 231 - 1], then return 0.

// Assume the environment does not allow you to store 64-bit integers (signed or unsigned).


function reverse(x )  {

    let xcopy=x;
    x=Math.abs(x)
    let rev=0
    while (x>0){
        let last=Math.floor(x%10)
        rev=(10*rev)+last
        x=Math.floor(x/10)
    }
    let limit=Math.pow(2,31)
    if (rev<-limit || rev>limit) return 0
    return (xcopy<0) ? -1*rev:rev
};