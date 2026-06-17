let a = 1 - Math.random();
a = Math.ceil(a * 1000);
let tries = 0;
const ipt = document.querySelector("input");
const bt = document.querySelector("button");
bt.addEventListener("click", guess)
const head = document.querySelector(".heading");
const p = document.querySelector(".result p");

function check(str) {
    return /^\d+$/.test(str);
}

function reload() {
    head.classList.remove("gameWon", "gameLost");

    ipt.classList.remove("gameWon", "gameLost");
    ipt.placeholder = "Guess a Number 1 to 1000";

    const btn = document.querySelector(".result button");
    btn.remove();

    p.textContent = "";

    a = 1 - Math.random();
    a = Math.ceil(a * 1000);
    tries = 0;

    bt.hidden = false;
    bt.addEventListener("click", guess);
}

function gameOver(code) {
    bt.removeEventListener("click", guess);
    bt.hidden = true;

    if (code == 0) {
        ipt.placeholder = "You Have Won";
        head.classList.add("gameWon");
        ipt.classList.add("gameWon");
    }
    else {
        ipt.placeholder = "You Have Lost";
        head.classList.add("gameLost");
        ipt.classList.add("gameLost");
    }
    p.textContent = `The Original Number was ${a}. You used ${tries} tries, Wanna Try Again?`;

    const res = document.querySelector(".result");
    const retry = document.createElement("button");
    retry.textContent = "RETRY";
    res.appendChild(retry);
    retry.addEventListener("click", reload);
}

function evaluate(str) {
    if (str == "") {
        p.textContent = `GUESS SOMETHING (${tries} tries).`;
    }
    else if (!check(str)) {
        p.textContent = `You Entered \"${str}\"!!! Please Enter a VALID INTEGER from 1 to 1000 (${tries} tries).`;
    }
    else {
        let n = parseInt(str, 10);

        if (n < 1 || n > 1000) {
            p.textContent = `You Entered ${n}!!! Please Enter a VALID Integer from 1 to 1000 (${tries} tries).`;
        }
        else {
            tries++;
            if (n == a) {
                p.textContent = `You have GUESSED CORRECTLY in ${tries} tries.`;
                gameOver(0);
            }
            else {
                if (n > a) {
                    p.textContent = `INCORRECT GUESS, the Original Number is LOWER than ${n} (${tries} tries).`;
                }
                else {
                    p.textContent = `INCORRECT GUESS, the Original Number is HIGHER than ${n} (${tries} tries).`;
                }
                if (tries >= 10) {
                    gameOver(1);
                }
            }
        }
    }
}

function guess() {
    const str = ipt.value;
    ipt.value = ""
    evaluate(str)
}