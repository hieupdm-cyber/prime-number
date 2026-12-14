const checkPrime = document.getElementById("check-prime");
const findPrime = document.getElementById("find-prime");

checkPrime.addEventListener("submit", function(e) {
    e.preventDefault();
    const input = Number(document.getElementById("check").value);
    const checkResult = document.getElementById("checkResult")
    const result = check(input);
    result ? checkResult.textContent = `${input} là số nguyên tố` : checkResult.textContent = `${input} không phải số nguyên tố`;
});

function check(input) {
    if (input < 2) {
        return false
    }
    for (let i = 2; i <= Math.sqrt(input); i++) {
            if (input % i === 0) {
                return false;
            }
        }
    return true;
};

findPrime.addEventListener("submit", function(e) {
    e.preventDefault();
    const input = Number(document.getElementById("find").value);
    const findResult = document.getElementById("findResult")
    findResult.textContent = find(input).join(",");

});

function find(input) {
    let count = 0;
    let i = 2;
    let result = [];

    while (count < input) {
        if (check(i)) {
            result.push(i);
            count++;
        }
        i++;
    }

    return result;
}