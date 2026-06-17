let a = 1 - Math.random();
a = Math.ceil(a * 1000);
let tries = 0;

function check(str) {
    return /^\d+$/.test(str);
}

function reload() {
    const head = document.querySelector(".heading");
    head.classList.remove("gameWon", "gameLost");

    const btn = document.querySelector(".result button");
    btn.remove();

    const ipt = document.querySelector("input");
    ipt.placeholder = "Guess a Number 1 to 1000";

    const p = document.querySelector(".result p");
    p.textContent = "";

    a = 1 - Math.random();
    a = Math.ceil(a * 1000);
    tries = 0;

    const bt = document.querySelector("button");
    bt.hidden = false;
    bt.addEventListener("click", guess);
}

function gameOver(code) {
    const bt = document.querySelector("button");
    bt.removeEventListener("click", guess);
    bt.hidden = true;

    const ipt = document.querySelector("input");
    ipt.placeholder = "Done";

    const p = document.querySelector(".result p");
    const head = document.querySelector(".heading");
    if (code == 0) {
        p.textContent += ` \nYou Have Won. `;
        head.classList.add("gameWon");
    }
    else {
        p.textContent += ` \nYou Have Lost. `;
        head.classList.add("gameLost");
    }
    p.textContent += `The Original Number was ${a}. Wanna Retry?`;

    const res = document.querySelector(".result");
    const retry = document.createElement("button");
    retry.textContent = "RETRY";
    res.appendChild(retry);
    retry.addEventListener("click", reload);
}

function evaluate(str) {
    const p = document.querySelector(".result p");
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
    const ipt = document.querySelector("input");
    const str = ipt.value;
    ipt.value = ""
    evaluate(str)
}

const bt = document.querySelector("button")
bt.addEventListener("click", guess)