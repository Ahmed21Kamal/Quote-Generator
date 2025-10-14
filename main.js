let quote = document.getElementById('quote');
let newQuote = document.getElementById('new-quote');


// مصفوفة فيها مجموعة اقتباسات
let quotes = [
  "Believe in yourself.",
  "Never give up.",
  "Dream big and work hard.",
  "Success is no accident.",
  "Stay positive and strong."
];


newQuote.onclick = function() {
    let string = Math.floor(Math.random() * quotes.length);
    quote.innerText = quotes[string];
}

