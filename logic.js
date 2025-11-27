
const alphabets = [
  "a",
  "b",
  "c",
  "d",
  "e",
  "f",
  "g",
  "h",
  "i",
  "j",
  "k",
  "l",
  "m",
  "n",
  "o",
  "p",
  "q",
  "r",
  "s",
  "t",
  "u",
  "v",
  "w",
  "x",
  "y",
  "z",
];
var vowelsArr = [];

for (let i = 0; i < alphabets.length; i++) {
  //   console.log(alphabets[i]);
  if (
    alphabets[i] == "a" ||
    alphabets[i] == "e" ||
    alphabets[i] == "i" ||
    alphabets[i] == "o" ||
    alphabets[i] == "u"
  ) {
    vowelsArr.push(alphabets[i]);

    let keyToDelete = alphabets.indexOf(alphabets[i]);
    console.log(keyToDelete);
    alphabets.splice(keyToDelete, 1);
  }
}

console.log("Consonents: ", alphabets);
console.log("Vowels: ", vowelsArr);