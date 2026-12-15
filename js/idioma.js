// Botão EN/PT: troca os textos da página entre português e inglês.
// Ao mudar um texto no index.html, mudar também aqui; sem tradução, ele fica em português.
// As mensagens do WhatsApp continuam em português, para a Maiara entender.
const INGLES = {
  // Título da aba, topo e acessibilidade
  'Studio Pulse | Treino personalizado em Penápolis - SP': 'Studio Pulse | Personal training in Penápolis, Brazil',
  'Principal': 'Main',
  'Quem sou eu': 'About me',
  'Treinos': 'Workouts',
  'Ver o Studio Pulse no mapa': 'See Studio Pulse on the map',
  'Ver no mapa': 'See on the map',
  'Instagram do Studio Pulse': 'Studio Pulse on Instagram',
  'WhatsApp do Studio Pulse': 'Studio Pulse on WhatsApp',
  'Redes sociais': 'Social media',

  // Início
  'Transforme seu corpo': 'Transform your body',
  'e sua mente': 'and your mind',
  'Um treino feito para você, no seu ritmo, com quem tem mais de 13 anos de experiência. Aqui em Penápolis.': 'Training made for you, at your own pace, with a coach who has over 13 years of experience. Right here in Penápolis.',
  'Agendar minha avaliação': 'Book my assessment',
  'Você fala direto com a gente pelo WhatsApp.': 'You talk directly to us on WhatsApp.',
  'Maiara Cazarotti, fundadora do Studio Pulse, sorrindo de braços cruzados na academia': 'Maiara Cazarotti, founder of Studio Pulse, smiling with arms crossed at the gym',

  // Diferenciais
  'Por que treinar no Studio Pulse': 'Why train at Studio Pulse',
  'Atenção individual': 'Individual attention',
  'Cada treino é pensado para o seu corpo e o seu objetivo.': 'Every workout is designed for your body and your goal.',
  'Respeito ao seu ritmo': 'At your own pace',
  'Você evolui com constância, sem se comparar com ninguém.': 'You make steady progress, without comparing yourself to anyone.',
  'Ambiente acolhedor': 'A welcoming space',
  'Um espaço para se sentir em casa desde o primeiro dia.': 'A place to feel at home from day one.',

  // Quem sou eu
  'Maiara Cazarotti, profissional de Educação Física, sorrindo de braços cruzados com camiseta preta': 'Maiara Cazarotti, physical education professional, smiling with arms crossed in a black T-shirt',
  'Profissional de Educação Física com mais de 13 anos de experiência e fundadora do Studio Pulse': 'Physical education professional with over 13 years of experience and founder of Studio Pulse',
  'Escolhi viver daquilo que transforma pessoas. Foram anos de aulas e conversas, vendo de perto o quanto o movimento muda o corpo, a mente e o dia de alguém.': 'I chose to make a living from what transforms people. Through years of classes and conversations, I have seen up close how much movement changes someone’s body, mind and day.',
  'Em 2026, esse sonho virou o Studio Pulse: um espaço com a minha identidade, onde cada aluno recebe atenção individual e se sente em casa.': 'In 2026, that dream became Studio Pulse: a space with my own identity, where every client gets individual attention and feels at home.',
  'Conversar com a Maiara': 'Chat with Maiara',

  // Treinos
  'Qual treino': 'Which workout',
  'combina com você?': 'is right for you?',
  'Toque em uma opção para perguntar sobre ela no WhatsApp.': 'Tap an option to ask about it on WhatsApp.',
  'Funcional': 'Functional training',
  'Força, resistência e agilidade para o dia a dia.': 'Strength, endurance and agility for everyday life.',
  'Musculação': 'Strength training',
  'Ganho de força e definição com acompanhamento de perto.': 'Build strength and definition with close guidance.',
  'Alongamento e mobilidade': 'Stretching and mobility',
  'Mais flexibilidade e um corpo mais livre.': 'More flexibility and a body that moves freely.',
  'Treinos curtos e intensos, para quem tem pouco tempo.': 'Short, intense workouts for busy people.',
  'Retorno pós-cirúrgico': 'Return after surgery',
  'Volta progressiva ao movimento, após a liberação do seu médico.': 'A gradual return to movement, once your doctor clears you.',
  'Treino para idosos': 'Training for seniors',
  'Mobilidade, autonomia e qualidade de vida.': 'Mobility, independence and quality of life.',

  // Chamada final e botão fixo
  'O Studio Pulse é para você?': 'Is Studio Pulse for you?',
  'Venha descobrir.': 'Come and find out.',
  'Mande uma mensagem, venha conhecer o espaço e agende sua avaliação.': 'Send a message, come and see the space, and book your assessment.',
  'Agendar minha visita': 'Book my visit',
  'Agendar pelo WhatsApp': 'Book on WhatsApp',
};

// Guarda cada texto traduzível com a função que o atualiza
const textos = [];
const registrar = (original, atualizar) => {
  const chave = original.trim();
  if (INGLES[chave]) textos.push({ original, ingles: original.replace(chave, () => INGLES[chave]), atualizar });
};

registrar(document.title, (texto) => { document.title = texto; });

const nos = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
while (nos.nextNode()) {
  const no = nos.currentNode;
  registrar(no.data, (texto) => { no.data = texto; });
}

['alt', 'title', 'aria-label'].forEach((atributo) => {
  document.querySelectorAll(`body [${atributo}]`).forEach((el) => {
    registrar(el.getAttribute(atributo), (texto) => el.setAttribute(atributo, texto));
  });
});

const botaoIdioma = document.querySelector('.idioma');

function mudarIdioma(idioma) {
  const ingles = idioma === 'en';
  textos.forEach((item) => item.atualizar(ingles ? item.ingles : item.original));
  document.documentElement.lang = ingles ? 'en' : 'pt-BR';
  // O botão mostra o idioma para o qual vai trocar
  botaoIdioma.textContent = ingles ? 'PT' : 'EN';
  botaoIdioma.lang = ingles ? 'pt-BR' : 'en';
  botaoIdioma.setAttribute('aria-label', ingles ? 'PT: ver em português' : 'EN: view in English');
}

// O navegador pode bloquear o armazenamento; nesse caso, só não lembra a escolha
let salvo = null;
try { salvo = localStorage.getItem('idioma'); } catch { /* segue em português */ }

mudarIdioma(salvo === 'en' ? 'en' : 'pt-BR');
botaoIdioma.hidden = false;

botaoIdioma.addEventListener('click', () => {
  const novo = document.documentElement.lang === 'en' ? 'pt-BR' : 'en';
  mudarIdioma(novo);
  try { localStorage.setItem('idioma', novo); } catch { /* só não lembra */ }
});
