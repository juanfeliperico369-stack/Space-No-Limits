/* La libreta de Teo. Aparece después de la temporada 6: una hoja por clase de vuelo, con un consejo que sirve de verdad.
   No se guarda nada: las hojas que se tienen salen de los niveles ya jugados. */
const HOJAS = ['asc', 'orb:honda', 'orb:siete', 'ate', 'ate:viento', 'ate:geiser', 'sup:sombra', 'sup:ruina', 'sup:geiser', 'sup:polvo', 'sup:dron', 'aco', 'cam', 'cam:jefe1', 'cam:jefe2', 'con'];
const LIBRETA = {
  es: `El tramo se suelta en amarillo. En rojo ya no es ingeniería, es fe.
El planeta hace la mitad de la curva, y gratis. Empuje poco y déjelo trabajar.
Siete mundos halando al tiempo. No pelee con todos: espere, mire los puntos y empuje un poquito.
La pista ancha perdona. La angosta paga. Escoja según cómo durmió.
Con el paracaídas abierto manda el viento. Y solo hay un paracaídas. Yo preguntaría dos veces.
El géiser descansa tres segundos y sopla casi dos. Cuéntelos en voz alta. Yo los canto.
En lo oscuro, el eco es la linterna. Úselo antes de caminar, no después de perderse.
Los guardianes solo ven hacia adelante. Como mi jefe del taller. Pase por detrás.
Cuando pinta el círculo en el suelo, ya avisó. Más educado que muchos.
Dentro del polvo se camina a la mitad y se respira más. Dé la vuelta: es más corto.
El dron da vueltas igual siempre. Quédese quieto, apréndase la vuelta y pase.
Para entrar despacio hay que frenar antes. Suena obvio. Tengo una abolladura que dice que no.
No dispare por disparar: vaya por los cristales. Cada uno le carga el pulso.
La recolectora apunta a donde usted está. Entonces no esté ahí.
La guardiana tira en círculo. De lejos los huecos son grandes. De cerca no hay huecos.
Los nudos no son mi fuerte. Kenji dice que mire qué cambia y qué se queda igual. Sirve para todo.|Última hoja|Si alguien encontró esto, es que se me quedó en la nave. Quédesela. Tiene hojas en blanco al final. No las deje así.`,
  en: `Drop the stage on yellow. On red it’s no longer engineering, it’s faith.
The planet does half the turn, free of charge. Push a little and let it work.
Seven worlds pulling at once. Don’t fight them all: wait, watch the dots, push a touch.
The wide pad forgives. The narrow one pays. Choose by how you slept.
With the parachute open, the wind is in charge. And there’s only one parachute. I’d ask twice.
The geyser rests three seconds and blows for almost two. Count out loud. I sing them.
In the dark, echo is your torch. Use it before you walk, not after you’re lost.
The guards only see straight ahead. Like my old workshop boss. Go round the back.
When it draws the circle on the ground, that’s your warning. More polite than most people.
Inside the dust you walk at half speed and breathe more. Go around: it’s shorter.
The drone always flies the same loop. Stand still, learn the loop, then go.
To go in slowly you have to brake early. Sounds obvious. I have a dent that says otherwise.
Don’t shoot just to shoot: go for the crystals. Each one charges your pulse.
The harvester aims at where you are. So don’t be there.
The guardian fires in circles. From far away the gaps are wide. Up close there are no gaps.
Knots aren’t my thing. Kenji says to look at what changes and what stays the same. Works for everything.|Last page|If someone found this, I left it on the ship. Keep it. There are blank pages at the back. Don’t leave them that way.`,
  pt: `O estágio se solta no amarelo. No vermelho já não é engenharia, é fé.
O planeta faz metade da curva, e de graça. Empurre pouco e deixe ele trabalhar.
Sete mundos puxando ao mesmo tempo. Não brigue com todos: espere, olhe os pontos e empurre um pouquinho.
A pista larga perdoa. A estreita paga. Escolha conforme dormiu.
Com o paraquedas aberto quem manda é o vento. E só tem um paraquedas. Eu perguntaria duas vezes.
O gêiser descansa três segundos e sopra quase dois. Conte em voz alta. Eu canto.
No escuro, o eco é a lanterna. Use antes de andar, não depois de se perder.
Os guardiões só enxergam para a frente. Como meu chefe da oficina. Passe por trás.
Quando ele desenha o círculo no chão, já avisou. Mais educado que muita gente.
Dentro da poeira se anda na metade e se respira mais. Dê a volta: é mais curto.
O drone dá sempre a mesma volta. Fique parado, aprenda a volta e passe.
Para entrar devagar é preciso frear antes. Parece óbvio. Tenho um amassado que diz que não.
Não atire por atirar: vá atrás dos cristais. Cada um carrega o pulso.
A coletora mira onde você está. Então não esteja lá.
A guardiã atira em círculo. De longe os vãos são grandes. De perto não há vãos.
Nós não são o meu forte. O Kenji diz para olhar o que muda e o que fica igual. Serve para tudo.|Última página|Se alguém achou isto, é que ficou na nave. Fique com ela. Tem folhas em branco no fim. Não deixe assim.`,
  fr: `L’étage se largue au jaune. Au rouge, ce n’est plus de l’ingénierie, c’est de la foi.
La planète fait la moitié du virage, gratuitement. Poussez un peu et laissez-la travailler.
Sept mondes qui tirent en même temps. Ne luttez pas contre tous : attendez, regardez les points, poussez un rien.
La piste large pardonne. L’étroite paie. Choisissez selon votre nuit.
Parachute ouvert, c’est le vent qui commande. Et il n’y a qu’un parachute. Moi, je demanderais deux fois.
Le geyser se repose trois secondes et souffle presque deux. Comptez à voix haute. Moi, je les chante.
Dans le noir, l’écho est votre lampe. Servez-vous-en avant de marcher, pas une fois perdu.
Les gardiens ne voient que devant eux. Comme mon chef d’atelier. Passez par derrière.
Quand il dessine le cercle au sol, il a prévenu. Plus poli que bien des gens.
Dans la poussière, on marche deux fois moins vite et on respire plus. Faites le tour : c’est plus court.
Le drone fait toujours la même ronde. Restez immobile, apprenez la ronde et passez.
Pour entrer doucement, il faut freiner avant. Ça paraît évident. J’ai une bosse qui dit le contraire.
Ne tirez pas pour tirer : allez chercher les cristaux. Chacun recharge l’impulsion.
La récolteuse vise l’endroit où vous êtes. Alors n’y soyez pas.
La gardienne tire en cercle. De loin, les trous sont larges. De près, il n’y en a pas.
Les nœuds, ce n’est pas mon fort. Kenji dit de regarder ce qui change et ce qui reste pareil. Ça marche pour tout.|Dernière page|Si quelqu’un a trouvé ceci, c’est que je l’ai oublié dans le vaisseau. Gardez-le. Il reste des pages blanches à la fin. Ne les laissez pas comme ça.`,
  it: `Lo stadio si sgancia sul giallo. Sul rosso non è più ingegneria, è fede.
Il pianeta fa metà della curva, e gratis. Spingi poco e lascialo lavorare.
Sette mondi che tirano insieme. Non litigare con tutti: aspetta, guarda i puntini e spingi appena.
La pista larga perdona. Quella stretta paga. Scegli in base a come hai dormito.
Con il paracadute aperto comanda il vento. E di paracadute ce n’è uno solo. Io chiederei due volte.
Il geyser riposa tre secondi e soffia quasi due. Contali ad alta voce. Io li canto.
Al buio, l’eco è la torcia. Usala prima di camminare, non dopo esserti perso.
I guardiani vedono solo davanti. Come il mio capo in officina. Passa da dietro.
Quando disegna il cerchio per terra, ti ha già avvisato. Più educato di tanta gente.
Dentro la polvere si cammina a metà e si respira di più. Fai il giro: è più corto.
Il drone fa sempre lo stesso giro. Stai fermo, impara il giro e passa.
Per entrare piano bisogna frenare prima. Sembra ovvio. Ho un’ammaccatura che dice di no.
Non sparare tanto per sparare: vai a prendere i cristalli. Ognuno carica l’impulso.
La raccoglitrice mira dove sei. Allora non esserci.
La guardiana spara in cerchio. Da lontano i vuoti sono larghi. Da vicino non ce ne sono.
I nodi non sono il mio forte. Kenji dice di guardare cosa cambia e cosa resta uguale. Vale per tutto.|Ultima pagina|Se qualcuno l’ha trovata, vuol dire che l’ho lasciata sulla nave. Tienila. In fondo ci sono pagine bianche. Non lasciarle così.`
};
const hojaL = l => { const [a, t, x] = (LIBRETA[l || LH()] || LIBRETA.en).split('|'); return { h: a.split('\n'), t, x }; };
/** Qué hoja le toca a una fase: primero la de su modo, luego la general. */
const cualH = f => { const a = HOJAS.indexOf(f.tipo + ':' + f.mod); return a >= 0 ? a : HOJAS.indexOf(f.tipo); };
const hojasT = () => { const s = new Set(); for (let i = 60; i < 100; i++) if (i < S.nivel || S.est[i]) NIVELES[i / 10 | 0][i % 10].forEach(f => { const k = cualH(f); if (k >= 0) s.add(k); }); return s; };
const hojaH = k => k < 0 ? '' : '<aside class="hoja"><b>' + T('libreta') + '</b><p>' + hojaL().h[k] + '</p></aside>';
