"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let countDigits = (n) => {
    if (n == 0)
        return 1;
    let count = 0;
    n = Math.abs(n);
    while (n > 0) {
        n = Math.floor(n / 10);
        count++;
        console.log(`${n}----->${count}`);
    }
    return count;
};
console.log(countDigits(0));
console.log(Math.round(10.5));
//# sourceMappingURL=count.js.map