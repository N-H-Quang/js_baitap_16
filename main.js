let array = [];
let realNumberArray = [];

function getElementById(id) {
  return document.getElementById(id);
}

document.addEventListener("DOMContentLoaded", function () {
  const input = getElementById("input");
  const realNumberInput = getElementById("realNumberInput");
  const calculateButton = getElementById("calculateButton");
  const sumValue = getElementById("sumValue");
  const positiveValue = getElementById("positiveValue");
  const minValue = getElementById("minValue");
  const minPositiveValue = getElementById("minPositiveValue");
  const finalEventValue = getElementById("finalEventValue");
  const index1Value = getElementById("index1");
  const index2Value = getElementById("index2");
  const swapValue = getElementById("swapValue");
  const sortValue = getElementById("sortValue");
  const primeValue = getElementById("primeValue");
  const integerCountValue = getElementById("integerCountValue");
  const comparePositiveNegativeValue = getElementById("comparePositiveNegativeValue");

  input.addEventListener("change", (e) => {
    array = e.target.value
      .split(",")
      .filter((item) => !isNaN(item))
      .map((item) => parseInt(item));
  });

  realNumberInput.addEventListener("change", (e) => {
    realNumberArray = e.target.value
      .split(",")
      .filter((item) => !isNaN(item) && item.trim() !== "")
      .map((item) => parseFloat(item.trim()));
  });

  function positiveFunction() {
    positiveArray = [];
    for (let item in array) {
      if (array[item] > 0) {
        positiveArray.push(array[item]);
      }
    }

    return positiveArray;
  }

  function minValueFunction() {
    let minValue = 999999;
    if (array.length == 0) return "";
    for (let item in array) {
      if (minValue > array[item]) {
        minValue = array[item];
      }
    }

    return minValue;
  }

  function minPositiveValueFunction() {
    let minPositiveValue = 999999;
    let positiveArray = positiveFunction();
    if (positiveArray.length == 0) return "";
    for (let item in positiveArray) {
      if (minPositiveValue > positiveArray[item]) {
        minPositiveValue = positiveArray[item];
      }
    }

    return minPositiveValue;
  }

  function evenNumberFunction() {
    let evenNumber = -1;
    for (let item of array) {
        evenNumber = item %2 ===0 ? item : evenNumber;
    }

    return evenNumber;
  }

  function swapArrayElements(arr, index1, index2) {
    if (
      index1 < 0 ||
      index2 < 0 ||
        index1 >= arr.length ||
        index2 >= arr.length
    ) {
      return "Invalid indices";
    }

    let temp = arr[index1];
    arr[index1] = arr[index2];
    arr[index2] = temp;
    return arr;
  }

  function sortArray(arr) {
    return arr.sort((a, b) => a - b);
  }

  function isPrime(num) {
    if (num < 2) return false;
    if (num === 2) return true;
    if (num % 2 === 0) return false;
    
    for (let i = 3; i <= Math.sqrt(num); i += 2) {
      if (num % i === 0) return false;
    }
    return true;
  }

  function findFirstPrime() {
    for (let num of array) {
      if (isPrime(num)) {
        return num;
      }
    }
    return -1; 
  }

  function countIntegersInRealArray() {
    let count = 0;
    for (let num of realNumberArray) {
      if (Number.isInteger(num)) {
        count++;
      }
    }
    return count;
  }

  function comparePositiveNegative() {
    let positiveCount = 0;
    let negativeCount = 0;
    let zeroCount = 0;
    
    for (let num of array) {
      if (num > 0) {
        positiveCount++;
      } else if (num < 0) {
        negativeCount++;
      } else {
        zeroCount++;
      }
    }
    
    if (positiveCount > negativeCount) {
      return `Số dương nhiều hơn (${positiveCount} số dương, ${negativeCount} số âm${zeroCount > 0 ? ', ' + zeroCount + ' số 0' : ''})`;
    } else if (negativeCount > positiveCount) {
      return `Số âm nhiều hơn (${negativeCount} số âm, ${positiveCount} số dương${zeroCount > 0 ? ', ' + zeroCount + ' số 0' : ''})`;
    } else {
      return `Số dương và số âm bằng nhau (${positiveCount} số dương, ${negativeCount} số âm${zeroCount > 0 ? ', ' + zeroCount + ' số 0' : ''})`;
    }
  }

  calculateButton.addEventListener("click", () => {
    sumValue.innerHTML = array.reduce((sum, num) => sum + num, 0);
    positiveValue.innerHTML = positiveFunction().join(", ");
    minValue.innerHTML = minValueFunction();
    minPositiveValue.innerHTML = minPositiveValueFunction();
    finalEventValue.innerHTML = evenNumberFunction();
    swapValue.innerHTML = swapArrayElements(
      array,
      parseInt(index1Value.value),
      parseInt(index2Value.value)
    ).join(", ");
    sortValue.innerHTML = sortArray(array).join(", ");
    primeValue.innerHTML= findFirstPrime();
    integerCountValue.innerHTML = countIntegersInRealArray();
    comparePositiveNegativeValue.innerHTML = comparePositiveNegative();
  });
});
