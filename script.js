const quotes = [
    {
        quote: "Be yourself; everyone else is already taken.",
        author: "oscar Wilde"
    },
    {
        quote: "I'm selfish, impatient and a little insecure. I make mistakes, I am out of control and at times hard to handle. But if you can't handle me at my worst, then you sure as hell don't deserve me at my best.",
        author: "marilyn monroe"
    },
    {
        quote: "so many book,so little time.",
        author: "frank Zappa"
    },
    {
        quote: "Two things are infinite: the universe and human stupidity; and I'm not sure about the universe.",
    },
    {
        quote:"A room without books is like a body without a soul.",
        author: "Marcus Tullius Cicero"
        
    },
    {
        quote: "Be who you are and say what you feel, because those who mind don't matter, and those who matter don't mind.",
        author: "Bernard M. Baruch"
    },
    {
        quote:"You know you're in love when you can't fall asleep because reality is finally better than your dreams.",
        author: "Dr. Seuss"
    },
];
function generate(){
    const randomIndex = Math.floor(Math.random() * quotes.length);
    document.getElementById('quote').innerText = quotes[randomIndex].quote;
    document.getElementById('author').innerText = quotes[randomIndex].author;
}
window.onload = function() {
    generate();
};
