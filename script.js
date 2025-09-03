function AddingTypingEffect() {
    const introText = document.getElementById('#intro h1');
    const introPara = document.getElementById('#intro p');

    if(introText && introPara){
        const text = introText.textContent;
        const paragraph = introPara.textContent;

        introText.textContent = '';
        introPara.textContent = '';
        introPara.style.opacity = '0';

        // hero-text typing effect
        let i = 0;
        function typeIntro(){
            if(i < text.length){
                introText.textContent += text.charAt(i);
                i++;
                setTimeout(typeIntro, 100);
            }else{
                // paragraph typing effect
                introPara.style.opacity = '1';
                let j = 0;
                function typeParagraph(){
                    if(j < paragraph.length){
                        introPara.textContent += paragraph.charAt(j);
                        j++;
                        setTimeout(typeParagraph, 50);
                    }
                }
                setTimeout(typeParagraph, 500);
            }
        }

        setTimeout(typeIntro, 1000);
    }
}

AddingTypingEffect();
