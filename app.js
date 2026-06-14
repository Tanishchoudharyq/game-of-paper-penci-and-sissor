console.log("i just linked it to main file and i don't have idea how i m going to and and how much time it will take !!");
let paper = document.querySelector(".paper");
let stone = document.querySelector(".stone");
let sessior = document.querySelector(".sessior");
let playerScore = document.querySelector(".playerData");
let cmpScore = document.querySelector(".cmpData");
let playercount = document.querySelector(".playercount")
let cmpcount = document.querySelector(".cmpcount")
//for comp to choose

let genCmpChoice = () => {
    let allchoice = ["paper", "stone", "sessior"]
    let no = Math.floor(Math.random() * 3)
    return allchoice[no]
}

let match = (data, cmpChoice) => {
    if (data === cmpChoice) {
        console.log("Match Draw!")

    }
    document.querySelector(".result").style.backgroundColor = "blue"
    document.querySelector(".result").innerText = "Match Draw!"
}
/* paper , stone > player win
paper , sessior > cmp wins
stone , paper > cmp wins
stone ,  sessior> player wins 
sessior , paper > player wins 
sessior , stone > cmp wins*/
let count = 0;
let forcmpcount = 0;
let winPattern1 = (data, cmpChoice) => {
    if (data === "paper" && cmpChoice === "stone") {
        console.log("player wins")
        count++;
        playercount.innerText = count;

        document.querySelector(".result").style.backgroundColor = "green"
        document.querySelector(".result").innerText = "you win"
    } else if (data === "paper" && cmpChoice === "sessior") {
        console.log("cmp wins")
        forcmpcount++
        cmpcount.innerText = forcmpcount
        document.querySelector(".result").style.backgroundColor = "red"
        document.querySelector(".result").innerText = "you loose"
    } else if (data === "stone" && cmpChoice === "paper") {
        console.log("cmp wins")
        forcmpcount++
        cmpcount.innerText = forcmpcount
        document.querySelector(".result").style.backgroundColor = "red"
        document.querySelector(".result").innerText = "you loose"
    } else if (data === "stone" && cmpChoice === "sessior") {
        console.log("player wins")
        count++;
        playercount.innerText = count;
        document.querySelector(".result").style.backgroundColor = "green"
        document.querySelector(".result").innerText = "you win"
    } else if (data === "sessior" && cmpChoice === "paper") {
        console.log("Player wins")
        count++;
        playercount.innerText = count;
        document.querySelector(".result").style.backgroundColor = "green"
        document.querySelector(".result").innerText = "you win"
    } else if (data === "sessior" && cmpChoice === "stone") {
        console.log("cmp wins")
        forcmpcount++
        cmpcount.innerText = forcmpcount
        document.querySelector(".result").style.backgroundColor = "red"
        document.querySelector(".result").innerText = "you loose"
    }
}
let compChoice = genCmpChoice();
// console.log("Computer chose:", compChoice);

let mainGame = () => {
    let data = "ntg"
    paper.addEventListener("click", () => {
        data = "paper"
        let cmpChoice = genCmpChoice()
        match(data, cmpChoice)
        console.log("player choose = ", data, "||| cmp choose = ", cmpChoice)
        winPattern1(data, cmpChoice)

    })
    stone.addEventListener("click", () => {
        let cmpChoice = genCmpChoice()
        data = "stone"
        match(data, cmpChoice)
        console.log("player choose = ", data, "||| cmp choose = ", cmpChoice)
        winPattern1(data, cmpChoice)
    })
    sessior.addEventListener("click", () => {
        let cmpChoice = genCmpChoice()
        data = "sessior"
        match(data, cmpChoice)
        console.log("player choose = ", data, "||| cmp choose = ", cmpChoice)
        winPattern1(data, cmpChoice)
    })
    console.log(data)
}
let game = mainGame()