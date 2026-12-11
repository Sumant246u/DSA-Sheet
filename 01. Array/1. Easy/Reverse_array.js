/*
Input:
n = 5
arr = [1, 2, 3, 4, 5]

Output:
[5,4,3,2,1]

Explanation:
We are given an array containing 5 elements. We need to reverse the order of the elements.
*/

/*
APPROACH:
- Initialize left with index 0.
- Initialize right with the last index of the array.
- Swap the elements at left and right.
- Increment left and decrement right.
- Continue until left becomes greater than or equal to right.
- Finally, return the reversed array.
 */

// Code
function ReverseArray(arr){
    let left =0;
    let right = arr.length-1;

    while(left < right){
        let temp = arr[left];
        arr[left] = arr[right];
        arr[right] = temp;
        left++;
        right--;
    }
    return arr;
}
console.log(ReverseArray([1, 2, 3, 4, 5]));


// - Time Complexity: O(N) – We traverse approximately half of the array, which is O(N).
// - Space Complexity: O(1) – We use only a temporary variable and two pointers. No additional array is created.
