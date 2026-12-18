(function(){
var D={
pt:{skip:"Pular para o conteúdo",nav_label:"Principal",nav_about:"Sobre",nav_companies:"Empresas",nav_contact:"Contato",
h1:"Beleza e tecnologia em <em>um só grupo</em>.",
lead:"A Star Enterprises reúne a Perfect Cosmetics, nossa loja de cosméticos, e a Fly AI, nossa inteligência artificial. Trabalhamos com qualidade, inovação e compromisso com quem confia em nossos serviços.",
btn_contact:"Fale com a gente",btn_companies:"Conhecer as empresas",about_h:"Sobre nós",
about_1:"A Star Enterprises nasceu como Star Editions, empresa voltada ao mercado editorial. Com o tempo, identificamos novas oportunidades e redirecionamos nossa atuação para outros segmentos.",
about_2:"Esse caminho nos levou à criação da Perfect Cosmetics, empresa dedicada à revenda de cosméticos, e ao desenvolvimento da Fly AI, nossa inteligência artificial. Com a ampliação das atividades, adotamos o nome Star Enterprises, que representa melhor o grupo que somos hoje.",
about_3:"Mudamos de área, mas mantivemos os mesmos princípios: seriedade, dedicação e respeito ao cliente.",
companies_h:"Nossas empresas",
pc_p:"Revenda de cosméticos com uma seleção de produtos escolhidos com atenção à qualidade e à procedência. Nosso objetivo é oferecer boas opções de beleza e cuidado pessoal, com atendimento confiável e praticidade na hora da compra.",
pc_btn:"Visitar a loja",
fly_p:"Nossa inteligência artificial, criada para facilitar o dia a dia de pessoas e empresas com praticidade e tecnologia.",
fly_ph:"[O que a Fly AI faz na prática]",fly_btn:"Conhecer a Fly AI",
contact_h:"Vamos conversar?",contact_p:"Conte o que você precisa e respondemos o quanto antes:",contact_btn:"Enviar e-mail",
rights:"Todos os direitos reservados",lang_label:"Idioma",theme_dark:"Mudar para modo escuro",theme_light:"Mudar para modo claro",
meta:"Star Enterprises reúne a Perfect Cosmetics, loja de cosméticos, e a Fly AI, nossa inteligência artificial. Conheça o grupo e fale com a gente."},
en:{skip:"Skip to content",nav_label:"Main",nav_about:"About",nav_companies:"Companies",nav_contact:"Contact",
h1:"Beauty and technology in <em>one group</em>.",
lead:"Star Enterprises brings together Perfect Cosmetics, our cosmetics store, and Fly AI, our artificial intelligence. We work with quality, innovation and commitment to those who trust our services.",
btn_contact:"Get in touch",btn_companies:"Meet our companies",about_h:"About us",
about_1:"Star Enterprises started out as Star Editions, a company focused on the publishing market. Over time, we spotted new opportunities and shifted our work to other segments.",
about_2:"That path led us to create Perfect Cosmetics, a company dedicated to reselling cosmetics, and to develop Fly AI, our artificial intelligence. As our activities grew, we adopted the name Star Enterprises, which better represents the group we are today.",
about_3:"We changed fields, but we kept the same principles: seriousness, dedication and respect for the customer.",
companies_h:"Our companies",
pc_p:"Cosmetics reseller with a selection of products chosen with attention to quality and origin. Our goal is to offer good beauty and personal care options, with reliable service and convenience when you shop.",
pc_btn:"Visit the store",
fly_p:"Our artificial intelligence, built to make everyday life easier for people and businesses with convenience and technology.",
fly_ph:"[What Fly AI does in practice]",fly_btn:"Meet Fly AI",
contact_h:"Let’s talk?",contact_p:"Tell us what you need and we’ll reply as soon as we can:",contact_btn:"Send email",
rights:"All rights reserved",lang_label:"Language",theme_dark:"Switch to dark mode",theme_light:"Switch to light mode",
meta:"Star Enterprises brings together Perfect Cosmetics, a cosmetics store, and Fly AI, our artificial intelligence. Get to know the group and get in touch."},
es:{skip:"Saltar al contenido",nav_label:"Principal",nav_about:"Nosotros",nav_companies:"Empresas",nav_contact:"Contacto",
h1:"Belleza y tecnología en <em>un solo grupo</em>.",
lead:"Star Enterprises reúne a Perfect Cosmetics, nuestra tienda de cosméticos, y a Fly AI, nuestra inteligencia artificial. Trabajamos con calidad, innovación y compromiso con quienes confían en nuestros servicios.",
btn_contact:"Contáctanos",btn_companies:"Conoce nuestras empresas",about_h:"Sobre nosotros",
about_1:"Star Enterprises nació como Star Editions, una empresa dedicada al mercado editorial. Con el tiempo, identificamos nuevas oportunidades y redirigimos nuestra actividad hacia otros segmentos.",
about_2:"Ese camino nos llevó a crear Perfect Cosmetics, empresa dedicada a la reventa de cosméticos, y a desarrollar Fly AI, nuestra inteligencia artificial. Con la ampliación de las actividades, adoptamos el nombre Star Enterprises, que representa mejor al grupo que somos hoy.",
about_3:"Cambiamos de área, pero mantuvimos los mismos principios: seriedad, dedicación y respeto al cliente.",
companies_h:"Nuestras empresas",
pc_p:"Reventa de cosméticos con una selección de productos elegidos con atención a la calidad y a la procedencia. Nuestro objetivo es ofrecer buenas opciones de belleza y cuidado personal, con atención confiable y practicidad a la hora de comprar.",
pc_btn:"Visitar la tienda",
fly_p:"Nuestra inteligencia artificial, creada para facilitar el día a día de personas y empresas con practicidad y tecnología.",
fly_ph:"[Qué hace Fly AI en la práctica]",fly_btn:"Conoce Fly AI",
contact_h:"¿Hablamos?",contact_p:"Cuéntanos qué necesitas y te respondemos lo antes posible:",contact_btn:"Enviar correo",
rights:"Todos los derechos reservados",lang_label:"Idioma",theme_dark:"Cambiar a modo oscuro",theme_light:"Cambiar a modo claro",
meta:"Star Enterprises reúne a Perfect Cosmetics, tienda de cosméticos, y a Fly AI, nuestra inteligencia artificial. Conoce el grupo y contáctanos."}
};
var CODES={pt:"pt-BR",en:"en",es:"es"},root=document.documentElement,lang="pt";
function save(k,v){try{localStorage.setItem(k,v)}catch(e){}}
function read(k){try{return localStorage.getItem(k)}catch(e){return null}}
function effective(){var t=root.getAttribute("data-theme");if(t)return t;return window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}
function themeLabel(){var b=document.getElementById("themeBtn"),l=effective()==="dark"?D[lang].theme_light:D[lang].theme_dark;b.setAttribute("aria-label",l);b.title=l}
function setLang(l){
  if(!D[l])l="pt";lang=l;var d=D[l];root.lang=CODES[l];
  document.querySelectorAll("[data-i18n]").forEach(function(el){var k=el.getAttribute("data-i18n");if(d[k]==null)return;if(el.hasAttribute("data-html"))el.innerHTML=d[k];else el.textContent=d[k]});
  document.querySelectorAll("[data-i18n-aria]").forEach(function(el){el.setAttribute("aria-label",d[el.getAttribute("data-i18n-aria")])});
  var m=document.getElementById("metadesc");if(m)m.setAttribute("content",d.meta);
  document.querySelectorAll("[data-lang]").forEach(function(b){b.setAttribute("aria-pressed",b.getAttribute("data-lang")===l?"true":"false")});
  themeLabel();save("lang",l);
}
document.querySelectorAll("[data-lang]").forEach(function(b){b.addEventListener("click",function(){setLang(b.getAttribute("data-lang"))})});
document.getElementById("themeBtn").addEventListener("click",function(){var n=effective()==="dark"?"light":"dark";root.setAttribute("data-theme",n);save("theme",n);themeLabel()});
var st=read("theme");if(st==="dark"||st==="light")root.setAttribute("data-theme",st);
var sl=read("lang");setLang(sl&&D[sl]?sl:"pt");
})();
