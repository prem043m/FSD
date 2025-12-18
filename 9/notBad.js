function notBad(sentence) {
    const notIndex = sentence.indexOf("not");
    const badIndex = sentence.indexOf("bad");

    if (notIndex !== -1 && badIndex !== -1 && badIndex > notIndex) {
        return sentence.slice(0, notIndex) + 
               "good" + 
               sentence.slice(badIndex + 3);
    }
    return sentence;
}

// Examples
console.log(notBad("This dinner is not that bad!"));
console.log(notBad("This dinner is bad!"));
