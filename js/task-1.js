function slugify(text) {
    return text.toLowerCase().replaceAll(" ", "-");
}

console.log(slugify("Arrays for begginers")); // "arrays-for-begginers"
console.log(slugify("English for developer")); // "english-for-developer"
console.log(slugify("Ten secrets of JavaScript")); // "ten-secrets-of-javascript"
console.log(slugify("How to become a JUNIOR developer in TWO WEEKS")); // "how-to-become-a-junior-developer-in-two-weeks"


// ALTERNATIF

function slugify2(text) {
    return text.split(" ").join("-").toLowerCase();
}

console.log(slugify2("Arrays for begginers")); // "arrays-for-begginers"
console.log(slugify2("English for developer")); // "english-for-developer"
console.log(slugify2("Ten secrets of JavaScript")); // "ten-secrets-of-javascript"
console.log(slugify2("How to become a JUNIOR developer in TWO WEEKS")); // "how-to-become-a-junior-developer-in-two-weeks"
