/*
  CATÁLOGO DA MAISON JONAS. É só este arquivo que você edita para mexer nos produtos.

  dept:  "perfumaria" | "cosmeticos" | "casa"
  cat:   em qual filtro aparece (um só). Perfumaria: "masc", "fem", "splash".
         Cosméticos: "corpo", "rosto", "cabelo".
  img:   foto original em assets/. Depois de adicionar, rode: python3 tools/thumbs.py
         (sem a miniatura o site ainda funciona, só carrega a foto pesada).
  novo:  true faz o produto aparecer em "Chegaram agora" na página inicial.
  variants: opções do mesmo produto (volume ou versão). Cada uma pode trocar img, desc e full.
*/
window.WHATSAPP_NUMBER = "5516997056446";

window.PRODUCTS = [
  // ---------- PERFUMARIA ----------
  // Perfumes: masculinos
  { id:"asad", dept:"perfumaria", cat:["masc"], name:"Lattafa Asad", vol:"100 ml", img:"assets/asad.jpg",
    desc:"Oriental especiado, com baunilha e âmbar. Presença forte." },
  { id:"asad-bourbon", dept:"perfumaria", cat:["masc"], name:"Lattafa Asad Bourbon", vol:"100 ml", img:"assets/asad-bourbon.jpg",
    desc:"Amadeirado e especiado, com fundo levemente adocicado. Para a noite e ocasiões especiais." },
  { id:"cdn-intense", dept:"perfumaria", cat:["masc"], name:"Club de Nuit Intense Man", full:"Armaf Club de Nuit Intense Man", vol:"105 ml", img:"assets/club-de-nuit.jpg",
    desc:"Abre cítrico, com limão e abacaxi, e termina amadeirado e defumado. Alta fixação e projeção." },
  { id:"cdn-iconic", dept:"perfumaria", cat:["masc"], name:"Club de Nuit Iconic", full:"Armaf Club de Nuit Iconic", vol:"105 ml", img:"assets/club-de-nuit-iconic.jpeg",
    desc:"Começa cítrico e especiado e segue para um fundo amadeirado, que serve para várias ocasiões." },
  { id:"invictus", dept:"perfumaria", cat:["masc"], name:"Invictus", full:"Paco Rabanne Invictus", vol:"100 ml", img:"assets/invictus.jpeg",
    desc:"Fresco, com notas aquáticas e cítricas e fundo amadeirado." },
  { id:"salvo", dept:"perfumaria", cat:["masc"], name:"Salvo", full:"Maison Alhambra Salvo Eau de Parfum", vol:"100 ml", img:"assets/salvo.jpeg",
    desc:"Eau de parfum marcante, para o dia a dia e ocasiões especiais." },
  { id:"ferrari-black", dept:"perfumaria", cat:["masc"], name:"Scuderia Ferrari Black", full:"Scuderia Ferrari Black Eau de Toilette", vol:"125 ml", img:"assets/ferrari-black.jpeg",
    desc:"Clássico, aromático e intenso." },
  { id:"ck-be", dept:"perfumaria", cat:["masc"], name:"Calvin Klein CK Be", img:"assets/ck-be.jpg",
    desc:"Fresco e discreto, com lavanda, menta e almíscar. Fácil de usar no dia a dia.",
    variants:[ { label:"100 ml", vol:"100 ml" }, { label:"200 ml", vol:"200 ml" } ] },

  // Perfumes: femininos
  { id:"yara", dept:"perfumaria", cat:["fem"], name:"Lattafa Yara", vol:"100 ml", img:"assets/yara.jpg",
    desc:"Cremoso, com flores, frutas tropicais e baunilha suave." },
  { id:"yara-candy", dept:"perfumaria", cat:["fem"], name:"Lattafa Yara Candy", vol:"100 ml", img:"assets/yara-candy.jpg",
    desc:"Doce e frutado, com fundo suave." },
  { id:"fantasy", dept:"perfumaria", cat:["fem"], name:"Britney Spears Fantasy", vol:"100 ml", img:"assets/fantasy.jpg",
    desc:"Doce, com lichia vermelha, chocolate branco e almíscar. Um clássico." },
  { id:"rouge-royal", dept:"perfumaria", cat:["fem"], name:"Rouge Royal", full:"Princesse Marina de Bourbon Rouge Royal", vol:"100 ml", img:"assets/rougue-royal.jpeg",
    desc:"Frutas vermelhas e um fundo macio. Deixa rastro." },
  { id:"yara-elixir", dept:"perfumaria", cat:["fem"], name:"Lattafa Yara Elixir", vol:"100 ml", img:"assets/yara-elixir.jpeg",
    desc:"Eau de parfum doce e cremoso." },
  { id:"laloa-blue", dept:"perfumaria", cat:["fem"], name:"Laloa Blue", full:"Via Paris Laloa Blue Eau de Toilette", vol:"100 ml", img:"assets/laloa-blue.jpeg",
    desc:"Eau de toilette doce e frutada, em frasco azul. Para o uso diário." },
  { id:"liquid-brun", dept:"perfumaria", cat:["fem"], name:"Liquid Brun", full:"French Avenue Liquid Brun", vol:"100 ml", img:"assets/liquid-brun.jpeg",
    desc:"Quente, especiado e abaunilhado, sobre base amadeirada." },

  // ---------- BODY SPLASH (fica dentro de Perfumaria) ----------
  { id:"vs-aqua-kiss", dept:"perfumaria", cat:["splash"], name:"Victoria's Secret Aqua Kiss", tipo:"Body splash", vol:"250 ml", img:"assets/vs-aqua-kiss.jpeg",
    full:"Victoria's Secret Aqua Kiss Fragrance Mist",
    desc:"Leve e refrescante, para o dia a dia e depois do banho.",
    variants:[
      { label:"Normal" },
      { label:"Shimmer", name:"Victoria's Secret Aqua Kiss Shimmer", full:"Victoria's Secret Aqua Kiss Shimmer Fragrance Mist",
        img:"assets/vs-aqua-kiss-shimmer.jpeg", desc:"A versão com partículas de brilho, que perfuma e ilumina a pele." }
    ] },
  { id:"vs-love-spell", dept:"perfumaria", cat:["splash"], name:"Victoria's Secret Love Spell", tipo:"Body splash", vol:"250 ml", img:"assets/vs-love-spell.jpeg",
    full:"Victoria's Secret Love Spell Fragrance Mist",
    desc:"Floral frutado, para diferentes momentos do dia." },
  { id:"vs-velvet-petals", dept:"perfumaria", cat:["splash"], name:"Victoria's Secret Velvet Petals Shimmer", tipo:"Body splash", vol:"250 ml", img:"assets/vs-velvet-petals-shimmer.jpeg",
    full:"Victoria's Secret Velvet Petals Shimmer Fragrance Mist",
    desc:"Suave, com partículas de brilho que iluminam a pele." },
  { id:"vs-bare-vanilla", dept:"perfumaria", cat:["splash"], name:"Victoria's Secret Bare Vanilla Shimmer", tipo:"Body splash", vol:"250 ml", img:"assets/vs-bare-vanilla-shimmer.jpeg",
    full:"Victoria's Secret Bare Vanilla Shimmer Fragrance Mist",
    desc:"Baunilha aconchegante, com partículas de brilho." },
  { id:"vs-amber-romance", dept:"perfumaria", cat:["splash"], name:"Victoria's Secret Amber Romance", tipo:"Body splash", vol:"250 ml", img:"assets/vs-amber-romance.jpeg",
    full:"Victoria's Secret Amber Romance Fragrance Mist",
    desc:"Quente e acolhedor, com âmbar. Para quem gosta de cheiro marcante." },
  { id:"vs-midnight-bloom", dept:"perfumaria", cat:["splash"], novo:true, name:"Victoria's Secret Midnight Bloom Shimmer", tipo:"Body splash", vol:"250 ml", img:"assets/vs-midnight-bloom-shimmer.jpeg",
    full:"Victoria's Secret Midnight Bloom Shimmer Fragrance Mist",
    desc:"Floral cremoso e levemente adocicado, com fundo amadeirado. Tem pequenas partículas de brilho." },
  { id:"vs-seashell", dept:"perfumaria", cat:["splash"], novo:true, name:"Victoria's Secret Seashell Shimmer", tipo:"Body splash", vol:"250 ml", img:"assets/vs-seashell-shimmer.jpeg",
    full:"Victoria's Secret Seashell Shimmer Fragrance Mist",
    desc:"Gardênia e flores brancas, cremoso e tropical, com âmbar quente. Tem pequenas partículas de brilho dourado." },

  // ---------- COSMÉTICOS ----------
  { id:"locao-aqua-kiss", dept:"cosmeticos", cat:["corpo"], name:"Victoria's Secret Aqua Kiss Shimmer", tipo:"Loção corporal", vol:"236 ml", img:"assets/cosmetico-aqua-kiss-shimmer.jpeg",
    desc:"Hidratante com brilho e frescor leve. Deixa a pele macia e iluminada." },
  { id:"locao-velvet-petals", dept:"cosmeticos", cat:["corpo"], name:"Victoria's Secret Velvet Petals Shimmer", tipo:"Loção corporal", vol:"236 ml", img:"assets/cosmetico-velvet-petals-shimmer.jpeg",
    desc:"Brilho suave e hidratação para o dia a dia." },
  { id:"locao-bare-vanilla", dept:"cosmeticos", cat:["corpo"], name:"Victoria's Secret Bare Vanilla", tipo:"Loção corporal", vol:"236 ml", img:"assets/cosmetico-bare-vanilla.jpeg",
    desc:"Hidratante com baunilha, macio e de absorção rápida." },
  { id:"celimax", dept:"cosmeticos", cat:["rosto"], name:"Celimax Retinal Shot Tightening Booster", tipo:"Booster facial", vol:"15 ml", img:"assets/cosmetico-celimax-retinal-shot.jpeg",
    desc:"Retinal 0,1%, Panthenol 1% e Matrixyl 3000 3%." },
  { id:"medicube", dept:"cosmeticos", cat:["rosto"], novo:true, name:"Medicube Zero Pore Pad", tipo:"Discos faciais", vol:"155 g, 70 discos", img:"assets/cosmetico-medicube-zero-pore-pad.jpeg",
    desc:"Discos esfoliantes que ajudam a remover células mortas, controlar a oleosidade e desobstruir os poros, reduzindo a aparência de poros dilatados." },
  { id:"fino", dept:"cosmeticos", cat:["cabelo"], novo:true, name:"Fino Premium Touch Hair Mask", tipo:"Máscara capilar", vol:"", img:"assets/cosmetico-fino-hair-mask.jpeg",
    desc:"Tratamento com hidratação, nutrição e reparação. Ajuda a reduzir o frizz e a devolver maciez e brilho." },

  // ---------- CASA (roupas de cama, lençóis, enxoval) ----------
  // { id:"lencol-casal", dept:"casa", cat:[], name:"Jogo de lençol casal", vol:"4 peças", img:"assets/casa-lencol-casal.jpeg", desc:"..." },
];
