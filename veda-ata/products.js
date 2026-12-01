// Catálogo de produtos — edite esta lista para alterar o site.
// Campos: id, nome, categoria, material, descricao, medidas (opções), destaque
window.VEDA_CONFIG = {
  empresa: "Veda Ata",
  slogan: "Vedações industriais e agrícolas",
  // Fotos de referência dos itens (vitrine Agel). Para usar fotos próprias, coloque-as em assets/ e troque por "assets/".
  imagensBase: "https://agel.com.br/wp-content/uploads/",
  whatsapp: "5500000000000", // TROCAR: DDI + DDD + número, só dígitos
  telefone: "(00) 00000-0000",
  email: "contato@vedaata.com.br",
  endereco: "Endereço da loja, Cidade - UF",
  horario: "Seg a Sex, 8h às 18h · Sáb, 8h às 12h",
  facebook: "https://www.facebook.com/profile.php?id=61556792034003",
  instagram: ""
};

window.VEDA_CATEGORIAS = [
  { id: "oring", nome: "O-rings" },
  { id: "gaxeta", nome: "Gaxetas e raspadores" },
  { id: "retentor", nome: "Retentores" },
  { id: "auto", nome: "Linha automotiva" },
  { id: "industrial", nome: "Linha industrial" },
  { id: "agricola", nome: "Linha agrícola" },
  { id: "especial", nome: "Peças especiais" }
];

// Foto padrão de cada categoria (caminho relativo a imagensBase). Um produto pode ter "imagem" própria.
window.VEDA_IMAGENS = {
  oring: "2024/04/orings.jpg",
  gaxeta: "2024/04/gaxetas-raspadores.jpg",
  retentor: "2024/04/retentores.jpg",
  auto: "2024/04/linha-automotiva.jpg",
  industrial: "2024/04/reparos-industriais-1.jpg",
  agricola: "2024/04/reparos-agricolas-1.jpg",
  especial: "2024/04/pecas-especiais.jpg"
};

// "art" escolhe a ilustração usada se a foto não carregar.
window.VEDA_PRODUTOS = [
  // ---- Linhas da vitrine (aparecem primeiro) ----
  { id: "kits-orings", nome: "Kits de O-rings", categoria: "oring", art: "kit", imagem: "2023/05/kits-orings.jpg", material: "NBR 70 / FKM", descricao: "Estojos com as medidas de O-rings mais usadas na manutenção, organizados por tamanho.", medidas: ["Kit padrão", "Kit métrico", "Kit em polegadas", "Kit Viton"], destaque: true },
  { id: "orings", nome: "O-rings", categoria: "oring", imagem: "2024/04/orings.jpg", material: "NBR, FKM/Viton, silicone, EPDM", descricao: "Anéis de vedação para óleo, água, ar, combustíveis e produtos químicos. Medidas AS-568, métricas e sob medida.", medidas: ["Série AS-568", "Métrico", "Sob medida"], destaque: true },
  { id: "gaxetas-polymax", nome: "Gaxetas Polymax", categoria: "gaxeta", art: "haste", imagem: "2024/04/gaxetas-polymax.jpg", material: "Poliuretano (PU)", descricao: "Gaxetas de poliuretano para haste e pistão de cilindros hidráulicos. Resistentes a alta pressão e ao desgaste.", medidas: ["Haste", "Pistão", "Sob medida"], destaque: true },
  { id: "gaxetas-raspadores", nome: "Gaxetas e raspadores", categoria: "gaxeta", art: "raspador", imagem: "2024/04/gaxetas-raspadores.jpg", material: "PU / NBR / tecido", descricao: "Gaxetas de vedação e raspadores que limpam a haste e impedem a entrada de sujeira no cilindro.", medidas: ["Por diâmetro", "Sob medida"], destaque: true },
  { id: "retentores", nome: "Retentores", categoria: "retentor", imagem: "2024/04/retentores.jpg", material: "NBR / FKM + aço", descricao: "Retentores para eixos rotativos de bombas, motores, redutores, rodas e câmbios.", medidas: ["Por diâmetro do eixo", "Sob medida"], destaque: true },
  { id: "linha-automotiva", nome: "Linha automotiva", categoria: "auto", art: "retentor", imagem: "2024/04/linha-automotiva.jpg", material: "NBR / FKM / ACM", descricao: "Vedações para carros, caminhões e ônibus: retentores de roda, câmbio, diferencial e motor.", medidas: ["Por aplicação"], destaque: true },
  { id: "reparos-industriais", nome: "Reparos industriais", categoria: "industrial", art: "kit", imagem: "2024/04/reparos-industriais-1.jpg", material: "Conforme aplicação", descricao: "Kits de reparo para cilindros, prensas, injetoras e unidades hidráulicas industriais.", medidas: ["Informe marca e modelo"], destaque: true },
  { id: "reparos-agricolas", nome: "Reparos agrícolas", categoria: "agricola", art: "kit", imagem: "2024/04/reparos-agricolas-1.jpg", material: "NBR / PU / PTFE", descricao: "Kits para cilindros de tratores, plantadeiras, pulverizadores, colheitadeiras e implementos.", medidas: ["Informe marca e modelo"], destaque: true },
  { id: "reparos-pneumaticos", nome: "Reparos pneumáticos", categoria: "industrial", art: "kit", imagem: "2024/04/reparos-pneumaticos.jpg", material: "NBR / PU", descricao: "Reparos para cilindros e válvulas pneumáticas de ar comprimido.", medidas: ["Informe marca e modelo"], destaque: true },
  { id: "fita-guia-ptfe", nome: "Fita guia PTFE", categoria: "industrial", art: "guia", imagem: "2024/04/fita-guia-ptfe.jpg", material: "PTFE + bronze", descricao: "Fita de guia que centraliza pistão e haste, com baixo atrito e alta resistência ao desgaste.", medidas: ["Em rolo", "Cortada sob medida"], destaque: true },
  { id: "componentes-aco", nome: "Conjuntos e componentes de aço", categoria: "industrial", art: "kit", imagem: "2024/04/conjuntos-componentes-ago.jpg", material: "Aço", descricao: "Buchas, êmbolos, cabeçotes e conjuntos metálicos para cilindros hidráulicos.", medidas: ["Por amostra", "Por desenho"], destaque: true },
  { id: "pecas-especiais", nome: "Peças especiais", categoria: "especial", art: "pistao", imagem: "2024/04/pecas-especiais.jpg", material: "PU, NBR, PTFE, Nylon, POM", descricao: "Vedações e peças fabricadas a partir de amostra ou desenho técnico, inclusive em pequenas quantidades.", medidas: ["Por amostra", "Por desenho"], destaque: true },

  // ---- Itens específicos ----
  { id: "or-nbr", nome: "O-ring NBR 70", categoria: "oring", material: "NBR (Buna-N)", descricao: "Uso geral em óleo hidráulico, água e ar, de -30 °C a 100 °C.", medidas: ["Série AS-568", "Métrico", "Sob medida"] },
  { id: "or-viton", nome: "O-ring Viton (FKM)", categoria: "oring", material: "FKM / Viton", descricao: "Resiste a até 200 °C, combustíveis e produtos químicos.", medidas: ["Série AS-568", "Métrico", "Sob medida"] },
  { id: "or-silicone", nome: "O-ring silicone", categoria: "oring", material: "Silicone (VMQ)", descricao: "Para linha alimentícia e temperaturas de -60 °C a 220 °C.", medidas: ["Série AS-568", "Métrico"] },
  { id: "u-cup", nome: "Gaxeta U-cup de haste", categoria: "gaxeta", art: "haste", imagem: "2024/04/gaxetas-polymax.jpg", material: "Poliuretano (PU)", descricao: "Perfil U para hastes de cilindros hidráulicos, até 400 bar.", medidas: ["Haste 10 a 250 mm", "Sob medida"] },
  { id: "pist-comp", nome: "Vedação compacta de pistão", categoria: "gaxeta", art: "pistao", imagem: "2024/04/gaxetas-polymax.jpg", material: "NBR + POM + poliéster", descricao: "Conjunto de dupla ação com guias integradas, pronto para montar.", medidas: ["Cilindro 25 a 320 mm"] },
  { id: "rasp-a", nome: "Raspador de haste", categoria: "gaxeta", art: "raspador", material: "Poliuretano (PU)", descricao: "Remove sujeira e lama da haste antes que entrem no cilindro.", medidas: ["Haste 10 a 250 mm"] },
  { id: "rasp-met", nome: "Raspador com carcaça metálica", categoria: "gaxeta", art: "raspador", material: "PU + aço", descricao: "Montagem por interferência, para máquinas pesadas e de construção.", medidas: ["Haste 20 a 200 mm"] },
  { id: "gax-chevron", nome: "Gaxeta chevron (V)", categoria: "gaxeta", art: "gaxeta", material: "Tecido + borracha", descricao: "Jogo de anéis em V para prensas e cilindros de grande porte.", medidas: ["Sob medida"] },
  { id: "ret-ba", nome: "Retentor tipo BA", categoria: "retentor", material: "NBR + aço", descricao: "Lábio simples com mola, para eixos rotativos, redutores e bombas.", medidas: ["Por diâmetro do eixo"] },
  { id: "ret-bab", nome: "Retentor tipo BABSL", categoria: "retentor", material: "NBR / FKM", descricao: "Lábio duplo com proteção contra poeira, muito usado em máquinas agrícolas.", medidas: ["Por diâmetro do eixo"] },
  { id: "kit-macaco", nome: "Kit reparo de macaco hidráulico", categoria: "auto", art: "kit", material: "NBR / PU", descricao: "Vedações para macacos garrafa e jacarés de 2 a 50 toneladas.", medidas: ["2 t", "5 t", "10 t", "20 t", "Outro"] },
  { id: "auto-bascula", nome: "Reparo de cilindro basculante", categoria: "auto", art: "kit", material: "PU / NBR", descricao: "Vedações para cilindros telescópicos de caçambas e basculantes.", medidas: ["Informe marca e modelo"] },
  { id: "kit-cil", nome: "Kit reparo de cilindro de máquina pesada", categoria: "industrial", art: "kit", material: "Conforme aplicação", descricao: "Retroescavadeiras, escavadeiras, guindastes e empilhadeiras.", medidas: ["Informe marca e modelo"] },
  { id: "kit-bomba", nome: "Kit reparo de bomba hidráulica", categoria: "industrial", art: "kit", material: "Conforme aplicação", descricao: "Retentores, O-rings e anéis para bombas de engrenagem e pistão.", medidas: ["Informe marca e modelo"] },
  { id: "agri-trator", nome: "Kit cilindro de trator", categoria: "agricola", art: "kit", material: "PU / NBR", descricao: "Vedações para cilindros de direção, levante e concha de tratores.", medidas: ["Informe marca e modelo"] }
];
