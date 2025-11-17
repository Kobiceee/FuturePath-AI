/* --- Funções para index.html (Simulação de Inclusão) --- */

const btnMap = document.getElementById("btn-map");
if (btnMap) {
    btnMap.addEventListener("click", function(event) {
        if (this.classList.contains("disabled-link")) {
            event.preventDefault();
            alert("Preencha a sua idade e nível de escolaridade antes de iniciar o mapeamento de Skills!");
        }
    });
}
function checkInclusao() {
    const idade = parseInt(document.getElementById('idade').value);
    const escolaridade = document.getElementById('escolaridade').value;
    const messageElement = document.getElementById('inclusao-message');
    const btn_2 = document.getElementById("btn-map")

    if (isNaN(idade)) {
        alert("Por favor, insira sua idade.");
        return;
    }

    if (idade < 25 && idade > 13 && escolaridade !== 'superior') {
        messageElement.style.color = '#007bff';
        messageElement.innerHTML = `Excelente! Nosso programa tem foco especial em jovens (abaixo de 25 anos) e na requalificação de quem está fora do ensino superior para garantir uma transição justa. Seja bem-vindo(a) ao seu futuro!`;
        btn_2.classList.remove("disabled-link");
        document.getElementById("btn-map").scrollIntoView({behavior: "smooth"});

    } else if(idade < 14){
        messageElement.style.color =  '#f08383ff';
        messageElement.innerHTML = `Desculpe! Mas para participar deste programa, é necessário ter 14 anos ou mais. Isso se deve à legislação que regulamenta a idade mínima para atividades profissionais. Agradecemos seu interesse e esperamos poder contar com sua participação em breve.`
        btn_2.classList.add("disabled-link");
        document.getElementById('inclusao-message').scrollIntoView({behavior: "smooth"});

    } else {
        messageElement.style.color = '#333';
        messageElement.innerHTML = `Pronto(a) para sua jornada! A requalificação contínua é central para todos no novo mercado de trabalho.`;
        btn_2.classList.remove("disabled-link");
        document.getElementById("btn-map").scrollIntoView({behavior: "smooth"});
    }

    alert(`Verificação Concluída! Você tem ${idade} anos. Clique em 'Avaliação' para o próximo passo.`);
}


/* --- Funções para assessment.html (Simulação de Pontuação) --- */
const btnRoteiro = document.getElementById("btn_roteiro");
if (btnRoteiro) {
    btnRoteiro.addEventListener("click", function(event) {
        if (this.classList.contains("disabled-link")) {
            event.preventDefault();
            alert("Você precisa responder o mapeamento e ver seu resultado antes de acessar o roteiro!");
        }
    });
}

function calculateResults() {
    const form = document.getElementById('assessment-form');

    const q1Score = parseInt(document.querySelector('input[name="q1"]:checked')?.value || 0);
    const q2Score = parseInt(document.querySelector('input[name="q2"]:checked')?.value || 0);
    const q3Score = parseInt(document.querySelector('input[name="q3"]:checked')?.value || 0);
    

    const totalScore = q1Score + q2Score + q3Score;

 if (q1Score === 0 || q2Score === 0 || q3Score === 0) {
        alert("Por favor, responda todas as perguntas para ver seu resultado.");
        return;
    }  


    document.getElementById('final-score').textContent = totalScore;
    document.getElementById('results-panel').style.display = 'block';


    if (totalScore >= 5) {
        alert("Parabéns! Sua pontuação é alta em Soft Skills. Nossa IA o guiará para a especialização tecnológica.");
    } else {
        alert("Sua pontuação é Oka! Nossa IA irá focar no desenvolvimento de competências humanas e técnicas.");
    }
    
    let message = "";

    if (totalScore >= 9) {
        message = "Sua mente é movida por inovação! Você pensa além dos limites e transforma desafios em oportunidades. A Future Path AI identifica em você um perfil Visionário.";
    } else if (totalScore >= 6) {
        message = "Você é movido pela curiosidade e pela lógica. A Future Path AI reconhece em você um perfil Estrategista Analítico — alguém que une criatividade e método para gerar resultados reais.";
    } else if (totalScore >= 4) {
        message = "A Future Path AI identificou em você um perfil Colaborador Pragmático — equilibrado, adaptável e voltado para o trabalho em equipe.";
    } else {
        message = "Seu perfil é o de um Executor Tradicional — alguém que garante estabilidade e execução consistente.";
    }

    document.querySelector('.include-msg').textContent = message; 
    document.getElementById('results-panel')
    document.querySelector('.include-msg').textContent = message;

    document.getElementById("btn_roteiro").classList.remove("disabled-link");
    document.querySelector(".include-msg").scrollIntoView({behavior: "smooth"});
}



/* --- Funções para roadmap.html (Simulação de Conclusão) --- */

function completeModule(moduleId, moduleName) {
    const moduleElement = document.getElementById(`module-${moduleId}`);
    const nextStepMessage = document.getElementById('next-step-message');
    

    if (moduleId > 1) {
        const previousModule = document.getElementById(`module-${moduleId - 1}`);
        
        if (!previousModule.classList.contains('completed')) {
            alert(`Para acessar o Módulo ${moduleId}, você precisa concluir antes o Módulo ${moduleId - 1}.`);
            nextStepMessage.textContent = `Finalize o Módulo ${moduleId - 1} antes de avançar para o Módulo ${moduleId}.`;
            return;
        }
    }

    if (moduleElement.classList.contains('completed')) {
        alert(`Você já concluiu o módulo "${moduleName}".`);
        return;
    }

    moduleElement.classList.add('completed');
    alert(`Parabéns! O módulo "${moduleName}" foi concluído com sucesso. Próxima etapa liberada.`);

    if (moduleId < 3) {
        nextStepMessage.textContent = `Avançando: Prossiga para o Módulo ${moduleId + 1}.`;
    } else {
        nextStepMessage.textContent = `Jornada concluída! Você está pronto(a) para a vaga de 'Especialista em Transição Justa'.`;
    }

    /*"DesTrancar" os modulos */
    const nextModule = document.getElementById(`module-${moduleId + 1}`);
    if (nextModule) {
    nextModule.classList.remove('locked');
}
}



/* --- Funções para contatos footer --- */

const btn_ig = document.getElementById("btn-ig")
btn_ig.addEventListener("click", function(event){
    event.preventDefault();

    const bloco = document.createElement("section");
    bloco.classList.add("redes-container");

    bloco.innerHTML=`
        <a href="" id="sair"><i class="fa-solid fa-xmark"></i></a>
        <div class="redes-container">
        <h2>Conecte-se com a gente</h2>
        <h3>Instagram</a></h3>
            <div class="redes-links">
            <p><u><a href="https://www.instagram.com/kobiceee" target="_blank">Hendrik<i class="fa-brands fa-instagram"></i></a></u></p>
            <p><u><a href="" target="_blank">Taua<i class="fa-brands fa-instagram"></i></a></u></p>
            <p><u><a href="" target="_blank">Andrey<i class="fa-brands fa-instagram"></i></a></u></p>
            <p><u><a href="" target="_blank">Fabio<i class="fa-brands fa-instagram"></i></a></u></p>
            <p><u><a href="" target="_blank">Felipe<i class="fa-brands fa-instagram"></i></a></u></p>
            </div>
        </div>  
    `
    const destino = document.querySelector(".inserir_redes");

    destino.style.display = "block";

    destino.innerHTML="";
    
    destino.appendChild(bloco);

    document.querySelector(".inserir_redes").scrollIntoView({behavior: "smooth"});

    const btn_sair = document.getElementById("sair")
    btn_sair.addEventListener("click", function(event){
        event.preventDefault()
        destino.style.display = "none"
        document.querySelector(".redes").scrollIntoView({behavior: "smooth"});
    })
})

const btn_in = document.getElementById("btn-in")
btn_in.addEventListener("click", function(event){
    event.preventDefault();

    const bloco = document.createElement("section");
    bloco.classList.add("redes-container");

    bloco.innerHTML=`
        <a href="" id="sair"><i class="fa-solid fa-xmark"></i></a>
        <div class="redes-container" id="container">
        <h2>Conecte-se com a gente</h2>
        <h3>Linked<i class="fa-brands fa-linkedin"></i></a></h3>
            <div class="redes-links">
            <p><u><a href="https://www.linkedin.com/in/hendrik-bernardes-obice-2913842bb" target="_blank">Hendrik<i class="fa-brands fa-linkedin"></i></a></u></p>
            <p><u><a href="" target="_blank">Taua<i class="fa-brands fa-linkedin"></i></a></u></p>
            <p><u><a href="" target="_blank">Andrey<i class="fa-brands fa-linkedin"></i></a></u></p>
            <p><u><a href="" target="_blank">Fabio<i class="fa-brands fa-linkedin"></i></a></u></p>
            <p><u><a href="" target="_blank">Felipe<i class="fa-brands fa-linkedin"></i></a></u></p>
            </div>
        </div>  
    `
    const destino = document.querySelector(".inserir_redes");

    destino.style.display = "block";

    destino.innerHTML="";
    
    destino.appendChild(bloco);

    document.querySelector(".inserir_redes").scrollIntoView({behavior: "smooth"});

    const btn_sair = document.getElementById("sair")
    btn_sair.addEventListener("click", function(event){
        event.preventDefault()
        destino.style.display = "none"
        document.querySelector(".redes").scrollIntoView({behavior: "smooth"});
    })
})

const btn_git = document.getElementById("btn-git")
btn_git.addEventListener("click", function(event){
    event.preventDefault();

    const bloco = document.createElement("section");
    bloco.classList.add("redes-container");

    bloco.innerHTML=`
        <a href="" id="sair"><i class="fa-solid fa-xmark"></i></a>
        <div class="redes-container" id="container">
        <h2>Conecte-se com a gente</h2>
        <h3>GitHub</a></h3>
            <div class="redes-links">
            <p><u><a href="https://github.com/Kobiceee" target="_blank">Hendrik<i class="fa-brands fa-github"></i></a></u></p>
            <p><u><a href="" target="_blank">Taua<i class="fa-brands fa-github"></i></a></u></p>
            <p><u><a href="" target="_blank">Andrey<i class="fa-brands fa-github"></i></a></u></p>
            <p><u><a href="" target="_blank">Fabio<i class="fa-brands fa-github"></i></a></u></p>
            <p><u><a href="" target="_blank">Felipe<i class="fa-brands fa-github"></i></a></u></p>
            </div>
        </div>  
    `
    const destino = document.querySelector(".inserir_redes");

    destino.style.display = "block";

    destino.innerHTML="";
    
    destino.appendChild(bloco);

    document.querySelector(".inserir_redes").scrollIntoView({behavior: "smooth"});

    
    const btn_sair = document.getElementById("sair")
    btn_sair.addEventListener("click", function(event){
        event.preventDefault()
        destino.style.display = "none"
        document.querySelector(".redes").scrollIntoView({behavior: "smooth"});
    })

})

/* --- Funcao para verificacao de email --- */

const botao = document.getElementById("btn-form")
botao.addEventListener("click", function(event) {
    event.preventDefault();

    const i_email = document.getElementById("email").value.trim() 

    if (i_email === ""){
        alert ("Preencha o seu email, para ser avisado!");
        return;
    }
    if(!i_email.includes("@") || !i_email.includes(".")){
        alert ("Por favor, insira um e-mail válido")
        document.getElementById("form_cadastro").reset()
        return;
    }

    alert("Tudo certo! Você será um dos primeiros a experimentar o poder da FuturePath AI.")

    const bloco = document.createElement("div")
    bloco.classList.add("container")

    bloco.innerHTML=`
    <h3>Obrigado por acreditar no FuturePath!</h3>
    <p>
        Seu interesse acende nossa inovação. A FuturePath AI está ganhando forma, e você será chamado quando ela estiver pronta para guiá-lo.
    </p>
    `
    const inserir = document.getElementById("msg-final")
    inserir.appendChild(bloco)
    inserir.style.display = "block";

    document.getElementById("msg-final").scrollIntoView({behavior: "smooth"})
    
})