let f1 = document.getElementById("faah");
let c1 = document.getElementById("cels");



function fTOc() {
    let result = (parseFloat(f1.value) - 32) * 5 / 9;
    c1.value = result;
}


function cTOf() {
    let result = (parseFloat(c1.value) * 9 / 5) + 32;
    f1.value = result;
}
