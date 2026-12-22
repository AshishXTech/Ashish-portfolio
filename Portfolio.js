
const typingText = document.querySelector(".typing-text");

const text = "BCA Student | Aspiring Web Developer";

let charIndex = 0;

function typeEffect() {

    // One by one typing
    if (charIndex < text.length) {

        typingText.textContent += text.charAt(charIndex);

        charIndex++;

        setTimeout(typeEffect, 100);

    } 
    
    // 3 seconds wait, then delete everything at once
    else {

        setTimeout(function () {

            typingText.textContent = "";

            charIndex = 0;

            setTimeout(typeEffect, 500);

        }, 3000);

    }

}

typeEffect();