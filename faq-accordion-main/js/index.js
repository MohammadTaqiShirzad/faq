var btn1 = document.querySelectorAll('img');
var p1 = document.getElementById('p1');
var p2 = document.getElementById('p2');
var p3 = document.getElementById('p3');
var p4 = document.getElementById('p4');

function click1() {
    p1.classList.toggle('open');
    if (p1.classList.contains('open')) {
        btn1[1].src = "assets/images/icon-minus.svg";
    }
    else {
        btn1[1].src = "assets/images/icon-plus.svg";
    }
};
function click2() {
    p2.classList.toggle('open');
    if (p2.classList.contains('open')) {
        btn1[2].src = "assets/images/icon-minus.svg";
    }
    else {
        btn1[2].src = "assets/images/icon-plus.svg";
    }

};
function click3() {
    p3.classList.toggle('open');
    if (p3.classList.contains('open')) {
        btn1[3].src = "assets/images/icon-minus.svg";
    }
    else {
        btn1[3].src = "assets/images/icon-plus.svg";
    }

};
function click4() {
    p4.classList.toggle('open');
    if (p4.classList.contains('open')) {
        btn1[4].src = "assets/images/icon-minus.svg";
    }
    else {
        btn1[4].src = "assets/images/icon-plus.svg";
    }

}