function numCounter(text) {
  let onlyLetters = text.replace(/[^a-zA-ZəöüğışçƏÖÜĞİŞÇ]/g, "");
  return onlyLetters.length;
}

// Проверка
console.log(numCounter("Salam Dünya 123!")); // 10
console.log(numCounter("!123 Menim adim Ramaldi")); //16

