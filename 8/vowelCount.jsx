function vowelCount(str) {
  const vowels = { a:0, e:0, i:0, o:0, u:0 };

  str.toLowerCase().split("").forEach(ch => {
    if (vowels.hasOwnProperty(ch)) vowels[ch]++;
  });

  console.log(vowels);
}

vowelCount("Le Tour de France");
