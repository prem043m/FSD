function pluralize(noun, count){
    const irregulars ={
        'child': 'children',
        'person': 'people',
        'mouse': 'mice',
        'goose': 'geese',
        'man': 'men',
        'sheep': 'sheep',
        'fish': 'fish'
    };
    let pluralNoun;
    if(count === 1){
        pluralNoun = noun;
    }
    else if(irregulars[noun]){
        pluralNoun = irregulars[noun];
    }
    else{
        pluralNoun = noun + 's';
    }
    return `${count} ${pluralNoun}`;
}
console.log(pluralize('cat', 1));      // Output: "1 cat"
console.log(pluralize('cat', 3));      // Output: "3 cats"
console.log(pluralize('child', 2));    // Output: "2 children"
console.log(pluralize('person', 5));   // Output: "5 people"
console.log(pluralize('sheep', 4));    // Output: "4 sheep"