function bubblesort(arr:any[]):void{
    let swaps:boolean=true;
    let len:number=arr.length;
    while(swaps){
        let count:number=0
        for ( let i:number=0;i<len;i++){
            if (arr[i]>=arr[i+1]){
                [arr[i],arr[i+1]]=[arr[i+1],arr[i]]
                count++
            }
        }
        if (count===0){
            swaps=false
        }
        len--;
        

    }
}