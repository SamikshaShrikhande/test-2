function checkAnswer(selectedOption, correctAnswer){
    let resultPara = selectedOption.parentElement.parentElement.querySelector(".result");

    if(selectedOption.nextSibling.nodeValue.trim() === correctAnswer) {
        resultPara.textContent = "correct Answer";
        resultPara.style.color = "green";
    }
    else{
        resultPara.textContent = "wrong Answer";
        resultPara.style.color = "red";
    }
}