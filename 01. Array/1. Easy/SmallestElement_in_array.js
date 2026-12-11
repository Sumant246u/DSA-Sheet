
/*
Input:
n = 5
arr = [10, 5, 20, 2, 8]

Output:
2

Explanation:
The smallest element in the given array is 90.
 */

/*
APPROACH:

- Initialize a variable ans with the first element of the array.
- Traverse the array using a for loop.
- Compare each element with ans.
- If the current element is smaller than ans, update ans.
- Finally, return ans.
*/

// Code
function smallest(arr){
    let ans = arr[0];

    for(let i=1;i<arr.length;i++){
        if (arr[i] < ans) {
            ans = arr[i];
        }
    }
    return ans;
}
console.log(smallest( [10, 5, 20, 2, 8]))

// - Time Complexity: O(N) – We traverse the array once.
// - Space Complexity: O(1) – We use only one extra variable.