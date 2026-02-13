function searchFunction() {
    let input = document.getElementById("search").value.toLowerCase();
    let cards = document.getElementsByClassName("card");

    for(let i = 0; i < cards.length; i++) {
        let text = cards[i].innerText.toLowerCase();
        if(text.includes(input)) {
            cards[i].style.display = "block";
        } else {
            cards[i].style.display = "none";
        }
    }
}

let score = 0;

function answer(correct) {
    if(correct) {
        score++;
        alert("To‘g‘ri ✅");
    } else {
        alert("Noto‘g‘ri ❌");
    }
}

function finishTest() {
    alert("Sizning natijangiz: " + score + " ball");
}
