function removeDuplicates(nums){
    let x=0;
    let y=0;
    for (let i =0 ;i<nums.length;i++){
        if (nums[x]<nums[y]){
            x+=1
            let temp=nums[x]
            nums[x]=nums[y]
            nums[y]=temp
            
        }
        y+=1
    }
    return x+1
    
};