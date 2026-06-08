function getIndexToIns(arr, num) {
    // Step 1: sort array in ascending order
    arr.sort((a, b) => a - b);
  
    // Step 2: find correct insertion index
    const index = arr.findIndex(function(element) {
      return element >= num;
    });
  
    // Step 3: ensure a number is always returned
    return index === -1 ? arr.length : index;
  }