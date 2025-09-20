const phrases = [
  "Звучить непогано",
  "Так, це безперечно треба зробити",
  "Не думаю що це гарна ідея",
  "Може, не сьогодні?",
  "Комп'ютер каже: ні!",
]; // масив відповідей

while (true) {
  let phrase = prompt('Задайте ворожці запитання або натисніть "!"');
  if (phrase === "!") {
    alert("До побачення");
    break;
  }

  let random = Math.floor(Math.random() * phrases.length);

  console.log(random);
  console.log(phrases[random]);

  alert(phrases[random]);
}
