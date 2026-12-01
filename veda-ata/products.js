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
  { id: "retentor", nome: "Retentores" },
  { id: "haste", nome: "Vedação de haste" },
  { id: "pistao", nome: "Vedação de pistão" },
  { id: "raspador", nome: "Raspadores" },
  { id: "guia", nome: "Anéis guia" },
  { id: "gaxeta", nome: "Gaxetas" },
  { id: "kit", nome: "Kits de reparo" },
  { id: "auto", nome: "Linha automotiva" },
  { id: "especial", nome: "Peças especiais" }
];

// Foto padrão de cada categoria (caminho relativo a imagensBase). Um produto pode ter "imagem" própria.
window.VEDA_IMAGENS = {
  oring: "2024/04/orings.jpg",
  retentor: "2024/04/retentores.jpg",
  haste: "2024/04/gaxetas-polymax.jpg",
  pistao: "2024/04/gaxetas-polymax.jpg",
  raspador: "2024/04/gaxetas-raspadores.jpg",
  guia: "2024/04/fita-guia-ptfe.jpg",
  kit: "2024/04/reparos-industriais-1.jpg",
  auto: "2024/04/linha-automotiva.jpg",
  especial: "2024/04/pecas-especiais.jpg"
};

window.VEDA_PRODUTOS = [
  { id: "or-nbr", nome: "O-ring NBR 70", categoria: "oring", material: "NBR (Buna-N)", descricao: "Anel de vedação para óleo hidráulico, água e ar. Uso geral de -30 °C a 100 °C.", medidas: ["Série AS-568", "Métrico", "Sob medida"], destaque: true },
  { id: "or-viton", nome: "O-ring Viton (FKM)", categoria: "oring", material: "FKM / Viton", descricao: "Alta resistência a temperatura (até 200 °C), combustíveis e produtos químicos.", medidas: ["Série AS-568", "Métrico", "Sob medida"] },
  { id: "or-silicone", nome: "O-ring Silicone", categoria: "oring", material: "Silicone (VMQ)", descricao: "Indicado para linha alimentícia e temperaturas extremas, de -60 °C a 220 °C.", medidas: ["Série AS-568", "Métrico"] },
  { id: "kit-oring", nome: "Caixa de O-rings sortidos", categoria: "oring", material: "NBR 70", descricao: "Estojo com 382 peças em 30 medidas mais usadas na manutenção.", medidas: ["382 peças", "419 peças"], imagem: "2023/05/kits-orings.jpg" },

  { id: "ret-ba", nome: "Retentor tipo BA", categoria: "retentor", material: "NBR + aço", descricao: "Retentor com mola e lábio simples para eixos rotativos, caixas de redução e bombas.", medidas: ["Por diâmetro do eixo", "Sob medida"], destaque: true },
  { id: "ret-bab", nome: "Retentor tipo BABSL", categoria: "retentor", material: "NBR / FKM", descricao: "Lábio duplo com proteção contra poeira. Muito usado em máquinas agrícolas.", medidas: ["Por diâmetro do eixo"] },
  { id: "ret-alta", nome: "Retentor alta pressão", categoria: "retentor", material: "FKM", descricao: "Para bombas e motores hidráulicos com pressão até 10 bar no eixo.", medidas: ["Por diâmetro do eixo"] },

  { id: "u-cup", nome: "Vedação U-cup de haste", categoria: "haste", material: "Poliuretano (PU)", descricao: "Perfil U para hastes de cilindros hidráulicos, até 400 bar.", medidas: ["Haste 10 a 250 mm", "Sob medida"], destaque: true },
  { id: "step", nome: "Step seal de haste", categoria: "haste", material: "PTFE bronze + O-ring", descricao: "Baixo atrito e sem efeito stick-slip. Ideal para movimentos rápidos.", medidas: ["Haste 8 a 300 mm"] },
  { id: "buffer", nome: "Buffer seal", categoria: "haste", material: "PU + anel de apoio", descricao: "Vedação primária que protege o conjunto contra picos de pressão.", medidas: ["Haste 30 a 200 mm"] },

  { id: "pist-comp", nome: "Vedação compacta de pistão", categoria: "pistao", material: "NBR + POM + poliéster", descricao: "Conjunto de dupla ação com guias integradas, pronto para montar.", medidas: ["Cilindro 25 a 320 mm"], destaque: true },
  { id: "glyd", nome: "Glyd ring de pistão", categoria: "pistao", material: "PTFE bronze + O-ring", descricao: "Dupla ação, baixíssimo atrito e alta resistência ao desgaste.", medidas: ["Cilindro 16 a 500 mm"] },
  { id: "pist-u", nome: "U-cup de pistão", categoria: "pistao", material: "Poliuretano (PU)", descricao: "Simples ação para cilindros hidráulicos e pneumáticos.", medidas: ["Cilindro 20 a 250 mm"] },

  { id: "rasp-a", nome: "Raspador de haste simples", categoria: "raspador", material: "Poliuretano (PU)", descricao: "Remove sujeira e lama da haste antes que entrem no cilindro.", medidas: ["Haste 10 a 250 mm"] },
  { id: "rasp-met", nome: "Raspador com carcaça metálica", categoria: "raspador", material: "PU + aço", descricao: "Montagem por interferência, indicado para máquinas pesadas e de construção.", medidas: ["Haste 20 a 200 mm"] },

  { id: "guia-fen", nome: "Fita guia fenólica", categoria: "guia", material: "Resina fenólica + tecido", descricao: "Guia o pistão e a haste, absorvendo cargas laterais.", medidas: ["Em rolo", "Cortada sob medida"] },
  { id: "guia-ptfe", nome: "Fita guia PTFE bronze", categoria: "guia", material: "PTFE + bronze", descricao: "Baixo atrito para aplicações de alta velocidade.", medidas: ["Em rolo", "Cortada sob medida"] },

  { id: "gax-chevron", nome: "Gaxeta chevron (V)", categoria: "gaxeta", material: "Tecido + borracha", descricao: "Jogo de anéis em V para prensas e cilindros de grande porte.", medidas: ["Sob medida"] },
  { id: "gax-tranc", nome: "Gaxeta trançada", categoria: "gaxeta", material: "Grafite / PTFE / aramida", descricao: "Para bombas, válvulas e registros. Vendida por metro.", medidas: ["6 a 25 mm", "Por metro"] },

  { id: "kit-cil", nome: "Kit reparo de cilindro hidráulico", categoria: "kit", material: "Conforme aplicação", descricao: "Kit completo de vedações para retroescavadeiras, tratores, guindastes e empilhadeiras.", medidas: ["Informe marca e modelo"], destaque: true },
  { id: "kit-agricola", nome: "Kit reparo agrícola", categoria: "kit", material: "NBR / PU / PTFE", descricao: "Vedações para cilindros de plantadeiras, pulverizadores, colheitadeiras e implementos.", medidas: ["Informe marca e modelo"], imagem: "2024/04/reparos-agricolas-1.jpg", destaque: true },
  { id: "kit-pneu", nome: "Kit reparo pneumático", categoria: "kit", material: "NBR / PU", descricao: "Reparos para cilindros e válvulas pneumáticas de ar comprimido.", medidas: ["Informe marca e modelo"], imagem: "2024/04/reparos-pneumaticos.jpg" },
  { id: "kit-bomba", nome: "Kit reparo de bomba hidráulica", categoria: "kit", material: "Conforme aplicação", descricao: "Retentores, O-rings e anéis para bombas de engrenagem e pistão.", medidas: ["Informe marca e modelo"] },
  { id: "kit-macaco", nome: "Kit reparo de macaco hidráulico", categoria: "auto", material: "NBR / PU", descricao: "Vedações para macacos garrafa e jacarés de 2 a 50 toneladas.", medidas: ["2 t", "5 t", "10 t", "20 t", "Outro"] },
  { id: "auto-ret", nome: "Retentores automotivos", categoria: "auto", material: "NBR / FKM / ACM", descricao: "Retentores de roda, câmbio, diferencial e virabrequim para carros, caminhões e ônibus.", medidas: ["Por aplicação", "Por diâmetro do eixo"] },
  { id: "auto-bascula", nome: "Reparo de cilindro basculante", categoria: "auto", material: "PU / NBR", descricao: "Vedações para cilindros telescópicos de caçambas e basculantes.", medidas: ["Informe marca e modelo"] },

  { id: "esp-desenho", nome: "Vedação sob desenho", categoria: "especial", material: "PU, NBR, PTFE, Nylon, POM", descricao: "Fabricação de peças especiais a partir de amostra ou desenho técnico, em pequenas quantidades.", medidas: ["Por amostra", "Por desenho"], destaque: true },
  { id: "esp-aco", nome: "Componentes de aço", categoria: "especial", material: "Aço", descricao: "Conjuntos e componentes metálicos como buchas, êmbolos e cabeçotes para cilindros.", medidas: ["Por amostra", "Por desenho"], imagem: "2024/04/conjuntos-componentes-ago.jpg" }
];
