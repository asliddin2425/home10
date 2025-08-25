function shortenWords(str) {
  let words = str.split(" ");
  let result = [];

  for (let word of words) {
    if (word.length > 2) {
      let short = word[0] + (word.length - 2) + word[word.length - 1];
      result.push(short);
    } else {
      result.push(word);
    }
  }

  return result.join(" ");
}

const input = "Every developer likes to mix kubernetes and javascript";
console.log(shortenWords(input));