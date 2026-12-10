
/* Find the Largest Element in an Array.

Input:
n = 5
arr = [1, 8, 7, 56, 90]

Output:
90

Explanation:
The largest element in the given array is 90.
*/

/*
APPROACH:-
- Initialize ans with the first element of the array.
- Traverse the entire array.
- If the current element is greater than ans, update ans.
- Finally, return ans.
*/

// Code

function largest (arr){
    let ans = arr[0]
    for(let i=0; i<arr.length;i++){
        if(arr[i]> ans){
            ans= arr[i]
        }
    }
    return ans;
}
console.log(largest([1, 8, 7, 56, 90]))
