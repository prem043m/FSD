function translate(text){
    const vowels = 'aeiouAEIOU';
    let result = '';

    for(let char of text){
        if(/^[a-z]$/i.test(char) && !vowels.includes(char)){
            result += char + 'o' + char;
        }
        else{
            result += char;
        }
    }
    return result;
}

console.log(translate("hello")); // Output: "hohelollolo"
