function hello() {
return "hello edabit.com" 
}

function triArea(base, height) {
  return (base * height) / 2;
}


function nextEdge(side1, side2) {
  return side1 + side2 - 1;
}

function howManySeconds(hours) {
  return hours * 3600;
}

function calcAge(age) {
  return age * 365;
}


function giveMeSomething(a) {
  return "something " + a;
}

function binary(decimal) {
  return decimal.toString(2);
}

const REGEXP = /\b\d{2}:\d{2}\b/g;


function shiftToLeft(x, y) {
  return x * Math.pow(2, y);
}

function matchHouses(step) {
  if (step === 0) {
    return 0;
  }

  return 6 + (step - 1) * 5;
}

function canNest(arr1, arr2) {
  let min1 = Math.min.apply(null, arr1);
  let max1 = Math.max.apply(null, arr1);
  let min2 = Math.min.apply(null, arr2);
  let max2 = Math.max.apply(null, arr2);

  return min1 > min2 && max1 < max2;
}

function whichIsLarger(f, g) {
  if (f() > g()) {
    return "f";
  } else if (g() > f()) {
    return "g";
  } else {
    return "neither";
  }
}

function seriesResistance(arr) {
  let total = arr.reduce((sum, num) => sum + num, 0);

  if (total <= 1) {
    return total + " ohm";
  }

  return total + " ohms";
}