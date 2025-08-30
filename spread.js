const nums = [1, 2, 3];
console.log(...nums);

const number = [11,545,55,521];

console.log(Math.max(...number));

// jdi amra array[] ke copy kore arekta array banaite cai, tahole copy array er man ta chnage hole main man tao change hoye jay!
// asole spread(...) 3 ta dot er maddome amra array er vitore elements guloke alada alada kore pai, tahole segula array thake na

// const array = [1,52,811,581];
// const array2 = array;
// array2.push(45);
// console.log(array)
const array = [1,52,811,581];
const array2 = [...array];
array2.push(45);
const thired = [...array2, 12,122,13]
// console.log(array2)
// console.log(thired);

// supppose amra caile 2 ta array keo spread er maddome eksathe koray dite pari

const spread1 = [1,26,65,2,36];
const spread2 = [4,51,51,52];
const all = [...spread1, "ekhane second", ...spread2];
console.log(all)