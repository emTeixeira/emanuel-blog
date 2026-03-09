export type PostCategory = "Poema" | "Reflexão" | "Fragmento" | "Pensamento";

export interface Post {
  id: string;
  slug: string;
  title: string;
  date: string;
  category: PostCategory;
  excerpt: string;
  content: string;
  isPoetry?: boolean;
  readingTime: number;
}

export interface Comment {
  id: string;
  postId: string;
  name: string;
  text: string;
  date: string;
}

export const posts: Post[] = [
  {
    id: "1",
    slug: "morrendo-de-amor",
    title: "Morrendo de Amor",
    date: "2026-03-09T12:00:00",
    category: "Poema",
    excerpt: "Aceitar o que se vai, preservar o que ficou e encontrar forças para recomeçar.",
    content: `De tanto amor
o fim chegou.

Em tanta dor
meu mundo parou.

Do meu plangor,
fatigado estou,

para resistir
e me recompor.

Devo assim seguir,
aceitar quem sou,

me reconstruir,
morrendo de amor,

entender, no fim,
que só a mim restou.`,
    isPoetry: true,
    readingTime: 1,
  },
  {
    id: "2",
    slug: "sobre-recomecar",
    title: "Sobre Recomeçar",
    date: "2026-02-28T01:21:32",
    category: "Reflexão",
    excerpt: "Recomeçar não é apagar o que foi. É olhar para trás com gentileza e escolher caminhar de novo.",
    content: `Recomeçar não é apagar o que foi. É compreender que todo ciclo tem seu fim e cabe a nós avaliar, na balança do nosso coração, quando um recomeço é necessário.

Há quem pense que recomeçar é um ato de fraqueza. Eu vejo diferente: considero que é a forma mais corajosa de viver. Essa mudança pode envolver amigos, cidade, emprego ou qualquer aspecto da vida. O que todos os recomeços têm em comum é a capacidade de autoavaliação.

Reconhecer que a vida seguiu por um caminho errado e decidir voltar torna você um ser humano mais sábio. Exige aceitar que erramos, que mudamos e que o que antes fazia sentido talvez já não faça.

E está tudo bem.

A vida não é reta nem linear. É feita de curvas, pausas, voltas e desvios inesperados. A cada recomeço, provamos que ainda estamos errando, aprendendo e mudando.

Afinal, viver é aprender e não se aprende sem errar. O importante é aquele pequeno instante de coragem que nos faz mudar.`,
    readingTime: 3,
  },
  {
    id: "3",
    slug: "pensamento-da-manha",
    title: "Pensamento da Manhã",
    date: "2022-03-20T22:40:02",
    category: "Pensamento",
    excerpt: "A rotina corrida muitas vezes nos impede de ver o quão importante é a pessoa que nos tornamos.",
    content: `A rotina corrida muitas vezes nos impede de ver o quão importante é a pessoa que nos tornamos. Estamos tão presos no futuro que esquecemos de olhar para quem fomos, quem somos e, então, quem seremos.

O processo de crescimento importa tanto quanto as metas, objetivos e planos. Assimilar isso nos faz evoluir com consciência de quem fui, quem sou e quem quero ser.

É fundamental compreender o passado, viver o presente e sonhar com o futuro. Entendo que é difícil olhar para si mesmo, mas o processo de aprendizado que essa reflexão traz amadurece quem somos.`,
    readingTime: 1,
  },
  {
    id: "4",
    slug: "a-dor-das-palavras",
    title: "A Dor das Palavras",
    date: "2024-08-30T17:02:41",
    category: "Pensamento",
    excerpt: "As palavras têm peso.",
    content: `As palavras têm peso. Algumas levamos por anos sem distinguir ou ao menos perceber.

Uma frase dita pode moldar quem somos e como pensamos. Um elogio sincero pode mudar um dia inteiro. Uma palavra cruel pode marcar para sempre.

É importante entender que as palavras, dependendo do contexto, são lidas com o coração. Ter essa consciência amplia a inteligência emocional, aprimorando a responsabilidade emocional.

Por isso, devemos escolher com cuidado o que dizemos. Não por medo de errar, mas por respeito ao impacto que nossas palavras têm nos outros.`,
    readingTime: 2,
  },
  {
    id: "5",
    slug: "nas-lutas",
    title: "Nas lutas",
    date: "2018-08-21T23:17:38",
    category: "Poema",
    excerpt: "Eentre brigas e lutas, entre socos e correria.",
    content: `Nasci entre brigas e lutas,
entre socos e correria.

Levei comigo os hematomas
e as dores.

Há coisas que nunca saem de nós,
mesmo quando saímos delas.

Os tatames não mudam,
apenas se transformam.

Amanhã é um novo dia,
uma nova luta.`,
    isPoetry: true,
    readingTime: 1,
  },
];
