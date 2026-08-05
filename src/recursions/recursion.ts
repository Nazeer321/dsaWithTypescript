function cal(num:number):any {
    if(num>=6) return "system";
    
    console.log(num)
    cal(num+1)
    console.log(num)

}
// console.log(cal(5));
cal(1)


//  npx tsx src/recursions/recursion.ts  --> this is the command we need to use the run the. 
//  ts file so remeber the command of the system ok are you listening to the what im saying.