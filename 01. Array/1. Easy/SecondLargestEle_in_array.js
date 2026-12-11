/*
Input:
n = 6
arr = [12, 35, 1, 10, 34, 1]

Output:
34

Explanation:
We are given an array containing 6 elements. We need to find the second largest distinct element.
 */

/*
APPROACH:
- Initialize two variables: largest and secondLargest with -Infinity.
- Traverse the entire array.
- If the current element is greater than largest:
  - Update secondLargest with largest.
  - Update largest with the current element.
- Otherwise, if the current element is smaller than largest but greater than secondLargest, update secondLargest.
- Finally, return secondLargest.
 */

// Code
function secondLargest(arr){
    let largest = -Infinity;
    let SecondLarge= -Infinity;

    for(let i=0;i<arr.length;i++){
        if(arr[i] > largest){
            SecondLarge = largest;
            largest = arr[i];
        }
        else if(arr[i] < largest && arr[i] > SecondLarge){
            SecondLarge = arr[i];
        }
    }
    return SecondLarge === -Infinity ? -1: SecondLarge;
}
console.log(secondLargest([12, 35, 1, 10, 34, 1]));

// - Time Complexity: O(N) – We traverse the array only once.
// - Space Complexity: O(1) – We use only two extra variables.
