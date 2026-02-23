

const answer = document.querySelectorAll('.answer');
const plusBtns = document.querySelectorAll('.plus');


plusBtns.forEach((btn, index) => {
    btn.addEventListener('click', (e) => {
        answer[index].classList.toggle('active');
        if(answer[index].classList.contains('active')) {
            btn.src = "./assets/images/icon-minus.svg"
        }else{
            btn.src = "./assets/images/icon-plus.svg"
        }
    })
});


