const promises = [
    "Cuidar tu corazón",
    "Escuchar tus días malos",
    "Dedicarte canciones",
    "Hacerte reír sin motivo",
    "Celebrar tus sueños",
    "Respetar tus silencios",
    "Aprender a entenderte",
    "Recordar tus detalles",
    "Hablarte con cariño",
    "Ser sincero contigo",
    "Cuidar nuestra confianza",
    "Pedirte perdón de corazón",
    "Aprender de mis errores",
    "Darte tu espacio",
    "Valorar tus esfuerzos",
    "Compartir mis alegrías",
    "Escuchar tus historias",
    "Acompañar tus ilusiones",
    "Respetar tus decisiones",
    "Guardar nuestros recuerdos",
    "Sorprenderte con detalles",
    "Escribirte cosas bonitas",
    "Preguntarte cómo estás",
    "Tener paciencia contigo",
    "Cuidar mis palabras",
    "Reconocer mis errores",
    "Alegrarme por tus logros",
    "Respetar tus tiempos",
    "No dar tu cariño por hecho",
    "Hacer planes juntos",
    "Escuchar antes de responder",
    "Disfrutar nuestros ratitos",
    "Recordarte lo especial que eres",
    "Agradecer tu compañía",
    "Compartir mis canciones favoritas",
    "Hacerte sentir escuchada",
    "Hablar sin orgullo",
    "Cuidar lo que compartimos",
    "Aprender de nuestras diferencias",
    "Apoyar tus metas",
    "Respetar tus amistades",
    "Valorar tus opiniones",
    "Ser claro con mis sentimientos",
    "Buscar momentos para reír",
    "Cumplir mi palabra",
    "Aceptar tus días difíciles",
    "No apresurar tus decisiones",
    "Compartir mis sueños",
    "Cuidar nuestros pequeños momentos",
    "Dejarte ser tú",
    "Esforzarme por mejorar",
    "Disfrutar nuestras conversaciones",
    "Ser atento contigo",
    "No esconder mis errores",
    "Preguntar antes de suponer",
    "Respetar tus límites",
    "Celebrar tus buenas noticias",
    "Recordar nuestras risas",
    "Tener detalles inesperados",
    "Hablar con calma",
    "Agradecer tus palabras",
    "Cuidar nuestra privacidad",
    "No convertir diferencias en peleas",
    "Compartir nuevas experiencias",
    "Escuchar tus preocupaciones",
    "Darte ánimos",
    "Ser comprensivo",
    "Valorar tu manera de ser",
    "No hacer promesas vacías",
    "Respetar tus proyectos",
    "Disfrutar lo sencillo contigo",
    "Aceptar cuando no tengo razón",
    "No presionarte",
    "Cuidar mis acciones",
    "Recordar lo bonito de conocerte",
    "Compartir momentos tranquilos",
    "Respetar tus días ocupados",
    "Aprender a pedir disculpas",
    "Ser amable en días complicados",
    "Valorar tus pequeños gestos",
    "Hablar de lo que siento",
    "Dejar el orgullo a un lado",
    "Escuchar tus ideas",
    "Cuidar nuestros acuerdos",
    "Respetar a tu familia",
    "No compararte con nadie",
    "Celebrar tus avances",
    "Dar importancia a tus sentimientos",
    "Hacer espacio para tus sueños",
    "Disfrutar cada etapa",
    "Ser paciente con las circunstancias",
    "Agradecer cada detalle",
    "No olvidar el respeto",
    "Demostrar cariño con hechos",
    "Compartir más risas",
    "Aprender a resolver diferencias",
    "Cuidar la ilusión de vernos",
    "Valorar cada conversación",
    "Seguir conociéndote",
    "Elegirnos sin presiones",
    "Construir algo bonito juntos"
];

const reasons = [
    "Tu sonrisa",
    "Tus ojitos",
    "Tu risita",
    "Tu voz",
    "Tus ocurrencias",
    "Tu ternura",
    "Tu manera de hablar",
    "Tu sentido del humor",
    "Tus mensajes",
    "Tu forma de ser",
    "Tus abrazos",
    "Tu cariño",
    "Tu sinceridad",
    "Tu espontaneidad",
    "Tu personalidad",
    "Tus sueños",
    "Tus ideas",
    "Tu alegría",
    "Tu paciencia",
    "Tu valentía",
    "Tu manera de escuchar",
    "Tu creatividad",
    "Tu carácter",
    "Tu sensibilidad",
    "Tu forma de reír",
    "Tus pequeños detalles",
    "Tu entusiasmo",
    "Tu naturalidad",
    "Tu amabilidad",
    "Tu forma de expresarte",
    "Tu compañía",
    "Tus historias",
    "Tu imaginación",
    "Tu esfuerzo",
    "Tu curiosidad",
    "Tu autenticidad",
    "Tu forma de bromear",
    "Tu manera de sorprender",
    "Tu inteligencia",
    "Tu determinación",
    "Lo bonito de coincidir contigo",
    "Las ganas de contarte cosas",
    "Las canciones que me recuerdan a ti",
    "La ilusión de verte",
    "Nuestras conversaciones",
    "Nuestras tonterías",
    "Nuestros momentos tranquilos",
    "Lo mucho que disfruto escucharte",
    "Las ganas de hacerte sonreír",
    "Lo bonito de conocerte",
    "Porque me nace escribirte",
    "Porque me gusta escucharte reír",
    "Porque disfruto tus historias",
    "Porque me importa tu día",
    "Porque me gusta tu mundo",
    "Porque admiro tus ganas de crecer",
    "Porque me alegra verte feliz",
    "Porque me ilusiona hacer planes contigo",
    "Porque me gusta aprender de ti",
    "Porque contigo disfruto lo sencillo",
    "Porque me nace dedicarte canciones",
    "Porque valoro tus palabras",
    "Porque me encanta tu humor",
    "Porque me gusta descubrir tus gustos",
    "Porque admiro tus esfuerzos",
    "Porque me gusta compartir mis alegrías contigo",
    "Porque me importa tu tranquilidad",
    "Porque me gusta cómo piensas",
    "Porque me alegra saber de ti",
    "Porque disfruto nuestras bromas",
    "Porque me gusta tu originalidad",
    "Porque quiero verte cumplir tus sueños",
    "Porque valoro nuestras diferencias",
    "Porque me hace ilusión sorprenderte",
    "Porque me gusta conversar contigo",
    "Porque me nace tener detalles",
    "Porque admiro tu forma de aprender",
    "Porque disfruto imaginar nuevas aventuras",
    "Porque me gusta saber qué te emociona",
    "Porque me alegra compartir canciones",
    "Porque valoro tu confianza",
    "Porque me gusta que seas tú misma",
    "Porque me importa escucharte",
    "Porque me encanta tu manera de contar cosas",
    "Porque me alegra pensar en ti",
    "Porque disfruto conocerte más",
    "Porque me gusta tu energía",
    "Porque me nace desearte cosas bonitas",
    "Porque admiro tu independencia",
    "Porque me gusta compartir ratitos contigo",
    "Porque valoro tu manera de ver la vida",
    "Porque me ilusionan nuestros planes",
    "Porque me gusta descubrir cosas contigo",
    "Porque disfruto nuestras risas",
    "Porque me importa lo que sientes",
    "Porque me gusta celebrar contigo",
    "Porque me alegra haberte conocido",
    "Porque me nace cuidarte con respeto",
    "Porque me gusta hacerte regalos así",
    "Porque coincidir contigo fue bonito",
    "Porque eres tú"
];

const $ = id => document.getElementById(id);

function fill(id, arr, label) {
    arr.forEach((v, i) => {
        const a = document.createElement('article');
        const h = document.createElement('h2');
        const p = document.createElement('p');
        h.textContent = label + ' ' + (i + 1);
        p.textContent = v;
        a.append(h, p);
        $(id).append(a);
    });
}

fill('promiseList', promises, 'PROMESA');
fill('reasonList', reasons, 'RAZÓN');

function show(id) {
    document.querySelectorAll('main section').forEach(s => s.hidden = s.id !== id);
    window.scrollTo(0, 0);
}

document.querySelectorAll('[data-page]').forEach(b => b.onclick = () => show(b.dataset.page));
document.querySelectorAll('.back').forEach(b => b.onclick = () => show('home'));

$('envelope').onclick = () => {
    const b = $('envelope');
    b.classList.toggle('open');
    $('message').hidden = !$('message').hidden;
    b.setAttribute('aria-expanded', String(!$('message').hidden));
};

$('surprise').onclick = () => {
    $('secret').hidden = false;
    for (let i = 0; i < 35; i++) particle(true);
};

function particle(burst = false) {
    const e = document.createElement('i');
    e.textContent = Math.random() > .5 ? '♥' : '✦';
    e.style.left = Math.random() * 100 + '%';
    e.style.fontSize = 8 + Math.random() * 19 + 'px';
    e.style.animationDuration = 5 + Math.random() * 12 + 's';
    e.style.animationDelay = burst ? '0s' : -Math.random() * 15 + 's';
    $('stars').append(e);
    if (burst) setTimeout(() => e.remove(), 18000);
}

for (let i = 0; i < 45; i++) particle();

$('music').onclick = async () => {
    const a = $('audio');
    if (!a.paused) {
        a.pause();
        $('music').textContent = '♫ Reproducir música';
        return;
    }
    try {
        await a.play();
        $('music').textContent = 'Ⅱ Pausar música';
        $('status').textContent = '';
    } catch {
        $('status').textContent = 'Agrega musica.mp3 a la carpeta o escucha la canción en Spotify.';
    }
};

const extras = {"when": [["💌", "Estés triste", "Mamosh si hoy estás triste quisiera poder darte un abrazo de esos que duran un buen rato. No tienes que fingir que estás bien conmigo."], ["🌧️", "Tengas un mal día", "Mi vida sé que hay días en los que todo sale mal. Ojalá esta cartita te saque aunque sea una sonrisita."], ["🫂", "Me extrañes", "Yo también tengo ganas de verte y hablar contigo de cualquier tontería. Te mando un abrazo enorme mamosh."], ["☀️", "Estés feliz", "Me encanta saber que estás feliz. Ojalá me cuentes qué pasó porque también quiero alegrarme contigo."], ["🌙", "No puedas dormir", "Descansa mi niña hermosa. Lo que te preocupa puede esperar hasta mañana. Que tengas sueños bonitos."], ["🌱", "Dudes de ti", "Mamosh no olvides todo lo que has logrado. Yo admiro mucho las ganas que le pones a tus cosas."], ["🎉", "Logres algo", "Qué orgullo me da imaginarte cumpliendo eso que tanto querías. Espero que lo celebres muchísimo."], ["🤍", "Necesites espacio", "Si necesitas un ratito para ti está bien mi vida. No tienes que responderme ahora. Cuídate mucho."]], "future": [["🌅", "Ver un atardecer", "Quiero sentarme contigo a ver cómo se esconde el sol y hablar de cualquier cosa."], ["🗺️", "Conocer lugares", "Me gustaría salir contigo a conocer lugares y tomarnos un montón de fotitos."], ["🍿", "Una tarde de películas", "Una peli unas papitas y estar abrazaditos. No necesito un plan complicado."], ["🎓", "Cumplir nuestras metas", "Me haría mucha ilusión verte cumplir tus sueños y poder contarte también los míos."], ["🎶", "Compartir canciones", "Quiero que tengamos canciones que nos hagan acordar de algún día bonito juntos."], ["☕", "Conversaciones eternas", "De esas conversaciones en las que empezamos hablando de una cosa y terminamos riéndonos de otra."], ["📸", "Crear recuerdos", "Quiero tener fotitos de nuestros días bonitos para verlas después y decir qué lindo fue ese día."], ["🌿", "Crecer juntos", "Me gustaría que con el tiempo aprendamos a entendernos mejor y tengamos muchos días tranquilos juntos."]], "garden": [["🌷", "Tulipán", "Una florecita para esa sonrisa tuya que tanto me gusta."], ["🌻", "Girasol", "Para que te acuerdes de lo bonito que es verte feliz."], ["🌹", "Rosa", "Si pudiera te daría esta rosita en persona mamosh."], ["🌼", "Margarita", "Una flor por todas esas tonterías que me hacen reír contigo."], ["🪻", "Lavanda", "Para esos días en los que solo necesitas un poquito de tranquilidad."], ["🌸", "Cerezo", "Por esos ratitos contigo que quisiera guardar en una cajita."], ["🪷", "Loto", "Por todas las veces que sigues intentando aunque las cosas se compliquen."], ["💐", "Ramo para ti", "No son flores de verdad pero las hice para ti con muchísimo cariño mi Jhuli."]], "universe": [["✦", "Estrella de la alegría", "Si pudiera guardar tu risita en una estrella esta sería la tuya."], ["☾", "La luna", "Cuando mires la luna acuérdate de que alguien te desea una noche bonita."], ["✧", "Estrella de los sueños", "Me hace ilusión imaginarte consiguiendo todo eso que quieres."], ["🪐", "Saturno", "Todavía hay un montón de cosas bonitas que me gustaría conocer contigo."], ["✦", "Estrella del cariño", "Entre tanta gente qué suerte haber coincidido contigo mamosh."], ["☄", "Cometa", "A veces una conversación contigo basta para alegrarme el día."], ["✧", "Estrella de la confianza", "Quiero que podamos contarnos hasta las cosas difíciles sin miedo a hablar."], ["🌟", "Tu estrella", "Esta estrellita es tuya mi Jhuli. La puse aquí para recordarte cuánto te quiero."]]};
Object.entries(extras).forEach(([id, entries]) => {
 const grid = $(id+'Grid'), note = $(id+'Note');
 entries.forEach(([emoji,title,message],i) => {
  const b=document.createElement('button'); b.type='button'; b.className='extra-tile';
  const symbol=document.createElement('span'); symbol.className='tile-symbol'; symbol.textContent=emoji; symbol.setAttribute('aria-hidden','true');
  const label=document.createElement('strong'); label.textContent=title;
  const hint=document.createElement('small'); hint.textContent='Toca para descubrir';
  b.append(symbol,label,hint); b.setAttribute('aria-expanded','false'); grid.append(b);
  b.onclick=()=>{
   grid.querySelectorAll('button').forEach(x=>{x.classList.remove('selected');x.setAttribute('aria-expanded','false')});
   b.classList.add('selected');b.setAttribute('aria-expanded','true');
   note.querySelector('h2').textContent=title;note.querySelector('p').textContent=message;note.hidden=false;
   note.scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  };
 });
});
$('lightUp').onclick=()=>{ $('arrivalNote').hidden=false; document.querySelector('.arrival-light').classList.add('lit'); for(let i=0;i<20;i++)particle(true); };
const voice=$('voice'), bg=$('audio'); let resumeMusic=false;
function finishCall(){voice.pause();voice.currentTime=0;$('answerCall').hidden=false;$('endCall').hidden=true;$('callStatus').textContent='Puedes volver a escucharme';if(resumeMusic){bg.play().then(()=>{$('music').textContent='Ⅱ Pausar música'}).catch(()=>{});}resumeMusic=false;}
$('answerCall').onclick=async()=>{resumeMusic=!bg.paused;bg.pause();$('music').textContent='♫ Reproducir música';try{await voice.play();$('answerCall').hidden=true;$('endCall').hidden=false;$('callStatus').textContent='Escuchando tu mensajito…';}catch{finishCall();$('callStatus').textContent='No se pudo reproducir el audio';}};
$('endCall').onclick=finishCall;voice.onended=finishCall;
document.querySelectorAll('.back').forEach(b=>b.addEventListener('click',()=>{if(!voice.paused)finishCall();}));
$('music').addEventListener('click',()=>{if(!voice.paused){resumeMusic=false;voice.pause();voice.currentTime=0;$('answerCall').hidden=false;$('endCall').hidden=true;$('callStatus').textContent='Llamada terminada';}});
$('playCredits').onclick=()=>{const w=$('creditWindow');w.hidden=false;const r=w.firstElementChild;r.style.animation='none';void r.offsetWidth;r.style.animation='';};

const houseEntries = [["🛋️", "Salita", "Me hace ilusión estar abrazaditos viendo una peli y terminar hablando de cualquier tontería jajaja."], ["🍳", "Cocinita", "Quiero cocinar contigo mamosh aunque nos salga todo mal y terminemos pidiendo comida."], ["🌷", "Jardincito", "Me gustaría llenarlo de florecitas para ti y verte feliz cuidándolas."], ["🌙", "Balcón", "Qué bonito sería sentarnos juntitos a ver la luna y contarnos cómo nos fue en el día."], ["🐾", "Animalitos", "Imagínate tener unos animalitos y discutir de broma por quién les pone el nombre jajaja."], ["🚪", "Entrada", "Me hace ilusión imaginar un día en el que podamos llegar a casa y darnos un abrazote."], ["🖼️", "Recuerditos", "Quisiera guardar fotitos de nuestros días bonitos y verlas contigo cuando pase el tiempo."]];
houseEntries.forEach(([emoji,title,message])=>{const b=document.createElement("button");b.type="button";b.className="house-room";b.setAttribute("aria-pressed","false");const icon=document.createElement("span");icon.textContent=emoji;icon.setAttribute("aria-hidden","true");const label=document.createElement("strong");label.textContent=title;b.append(icon,label);$("houseRooms").append(b);b.onclick=()=>{$("houseRooms").querySelectorAll("button").forEach(x=>{x.classList.remove("selected");x.setAttribute("aria-pressed","false")});b.classList.add("selected");b.setAttribute("aria-pressed","true");$("houseNote").querySelector("h2").textContent=title;$("houseNote").querySelector("p").textContent=message;};});
