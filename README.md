````md
# Sorted Index Finder

## Overview
This project is a JavaScript implementation of a function that finds the lowest index at which a given number should be inserted into an array once it has been sorted in ascending order.

It demonstrates the use of array methods such as `sort()` and `findIndex()`.

---

## Functionality

The main function in this project:

```javascript
function getIndexToIns(arr, num)
````

### What it does:

* Takes an array of numbers and a single number as input
* Sorts the array in ascending order
* Finds the correct position where the number should be inserted
* Returns that index as a number

---

## Implementation

```javascript
function getIndexToIns(arr, num) {
  arr.sort((a, b) => a - b);

  const index = arr.findIndex(function(element) {
    return element >= num;
  });

  return index === -1 ? arr.length : index;
}
```

---

## Example Usage

### Example 1:

```javascript
getIndexToIns([1, 2, 3, 4], 1.5);
```

**Output:**

```
1
```

---

### Example 2:

```javascript
getIndexToIns([20, 3, 5], 19);
```

After sorting: `[3, 5, 20]`

**Output:**

```
2
```

---

## Key Concepts Used

* Array sorting with `sort()`
* Searching with `findIndex()`
* Conditional (ternary) operator
* Higher-order functions

---

## Learning Outcome

This project helps understand how to:

* Work with sorted data
* Determine insertion positions dynamically
* Use built-in JavaScript array methods effectively

---

## Author

Created as part of a JavaScript learning exercise.

```
```
