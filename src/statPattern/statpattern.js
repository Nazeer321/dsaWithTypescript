let star4pattern = () => {
  let n = 4;
  for (let i = 0; i < n; i++) {
    let row = "";
    for (let j = 0; j < n; j++) {
      row += " *";
      // console.log("*")
    }
    console.log(row);
  }
};
let rightSideTriangelPateern = (n, num = "") => {
  if (num == "") {
    for (let i = 0; i < n; i++) {
      let row = "";
      for (let j = 0; i >= j; j++) {
        row += " *";
      }
      console.log(row);
    }
  } else if (num == "numbers") {
    for (let i = 0; i < n; i++) {
      for (let j = 0; j <= i; j++) {
        process.stdout.write(String(" " + j));
      }
      console.log();
    }
  } else if (num == "sameNumbers") {
    for (let i = 0; i < n; i++) {
      for (let j = 0; j <= i; j++) {
        let k = i + 1;
        process.stdout.write(String(" " + k));
      }
      console.log();
    }
  }else if (num=='reverse_side_numbers'){
     for (let i = 0; i < n; i++) {
       for (let j = 0; j <= n-i; j++) {
         process.stdout.write(String(" " + j));
       }
       console.log();
     }

  }else if (num=='left-side-Triange'){
    for (let i =0;i<n;i++){
        let row=''
        for (let j=0;j<n-(i+1);j++){
            row+=' '
        }
        for (let k=0;k<i+1;k++){
            row+=""+k+" "
        }
        console.log(row)
    }
  }
};
rightSideTriangelPateern(10, "left-side-Triange");
