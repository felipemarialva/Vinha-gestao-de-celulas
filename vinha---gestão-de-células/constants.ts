
import { Study, Dynamic, Cell, UserRole } from './types';

export const COLORS = {
  primary: '#6B21A8', // Purple 800
  secondary: '#059669', // Emerald 600
  accent: '#A78BFA' // Violet 400
};

export const MOCK_STUDIES: Study[] = Array.from({ length: 52 }, (_, i) => ({
  id: i + 1,
  week: i + 1,
  theme: `Crescendo na Videira: Lição ${i + 1}`,
  bibleBase: "João 15:1-8",
  intro: "Jesus nos convida a permanecer nele para dar muito fruto. Sem ele, nada podemos fazer.",
  development: [
    "A poda é necessária para o crescimento.",
    "A seiva flui do tronco para os ramos.",
    "O fruto é o resultado natural da permanência."
  ],
  questions: [
    "O que significa 'permanecer' em Cristo no seu dia a dia?",
    "Você já sentiu a 'poda' de Deus em alguma área da sua vida?"
  ],
  application: "Dedique 15 minutos extras de oração esta semana pedindo por mais frutos espirituais.",
  prayer: "Senhor, ajuda-nos a estar ligados em Ti como ramos na videira."
}));

const DYNAMIC_THEMES: Array<'Quebra-gelo' | 'Comunhão' | 'Evangelismo' | 'Discipulado'> = [
  'Quebra-gelo', 'Comunhão', 'Evangelismo', 'Discipulado'
];

const DYNAMIC_TITLES = [
  "Teia da Comunhão", "Corda da Unidade", "Sal da Terra", "Luz no Mundo", 
  "O Espelho da Verdade", "Sementes de Fé", "O Barco no Mar", "Ponte de Oração",
  "Frutos do Espírito", "Armadura de Deus", "Caminho Estreito", "A videira e os Ramos",
  "O Bom Samaritano", "Talentos Escondidos", "Ovelha Perdida", "Casa na Rocha",
  "Pescadores de Homens", "Perdão Infinito", "Gratidão em Foco", "Alvo da Graça",
  "Escudo da Fé", "Espada do Espírito", "Capacete da Salvação", "Calçados da Paz",
  "Cinto da Verdade", "Couraça da Justiça", "Fogo do Avivamento", "Água da Vida",
  "Pão do Céu", "A Arca de Noé", "A Escada de Jacó", "O Sonho de José",
  "A Sarça Ardente", "O Cajado de Moisés", "A Muralha de Jericó", "A Força de Sansão",
  "O Coração de Davi", "A Sabedoria de Salomão", "O Carro de Elias", "O Manto de Eliseu",
  "A Fé de Ester", "A Paciência de Jó", "O Chamado de Isaías", "A Fornalha de Daniel",
  "O Ventre da Baleia", "O Anúncio de Maria", "A Estrela de Belém", "O Batismo de Jesus",
  "A Pesca Maravilhosa", "O Monte da Transfiguração", "A Santa Ceia", "O Túmulo Vazio"
];

export const MOCK_DYNAMICS: Dynamic[] = Array.from({ length: 52 }, (_, i) => {
  const theme = DYNAMIC_THEMES[i % 4];
  const name = DYNAMIC_TITLES[i] || `Dinâmica Espiritual ${i + 1}`;
  
  return {
    id: i + 1,
    name: name,
    theme: theme,
    objective: `Fortalecer o conceito de ${theme.toLowerCase()} entre os membros através de uma atividade prática.`,
    materials: ["Bíblia", "Papel e Caneta", "Criatividade"],
    steps: [
      "Inicie com uma breve oração pedindo direção.",
      "Explique as regras da atividade para todos os presentes.",
      "Realize a interação prática conforme o tema proposto.",
      "Finalize com uma reflexão bíblica sobre o que foi aprendido."
    ],
    estimatedTime: "15 a 20 min",
    biblicalContext: "João 15:1-12 - Exemplo de como devemos estar ligados."
  };
});

export const MOCK_CELLS: Cell[] = [
  {
    id: '1',
    name: 'Célula Boas Novas',
    leader: 'Ricardo Silva',
    supervisor: 'Pr. Anderson',
    address: 'Rua das Flores, 123, Centro',
    lat: -23.55052,
    lng: -46.633308,
    meetingDay: 'Quarta-feira',
    meetingTime: '19:30'
  },
  {
    id: '2',
    name: 'Célula Videira Sul',
    leader: 'Ana Oliveira',
    supervisor: 'Pr. Anderson',
    address: 'Av. Paulista, 1000, Bela Vista',
    lat: -23.561414,
    lng: -46.655881,
    meetingDay: 'Quinta-feira',
    meetingTime: '20:00'
  }
];
