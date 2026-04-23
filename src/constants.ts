export const COLORS = {
  fluente: "#064e3b",       // Verde Escuro
  iniciante: "#84cc16",     // Verde Lima
  preLeitor4: "#eab308",    // Amarelo
  preLeitor3: "#f97316",    // Laranja
  preLeitor2: "#ea580c",    // Laranja Escuro
  preLeitor1: "#fecaca",    // Vermelho Suave/Bege
};

export const RAW_DATA_PINDA = {
  "EM Profa Maria Madureira Salgado": [12, 12, 100, 0, 0, 17, 25, 50, 8],
  "EM Padre Mario Antonio Bonotti": [46, 46, 100, 9, 4, 15, 20, 37, 15],
  "EM Abdias Junior Santiago e Silva": [47, 47, 100, 2, 4, 15, 30, 43, 6],
  "EM Arthur de Andrade": [78, 76, 97, 5, 4, 12, 33, 32, 14],
  "EM Dr Angelo Paz da Silva": [48, 46, 96, 2, 2, 11, 17, 52, 15],
  "EM Dr Andre Franco Montoro": [57, 55, 96, 7, 4, 4, 25, 51, 9],
  "EM Dr Francisco de Assis Cesar": [49, 48, 98, 2, 0, 2, 40, 44, 13],
  "EM Dulce Pedrosa Romeiro Guimaraes": [37, 36, 97, 3, 0, 0, 58, 33, 6],
  "EM Joao Cesario": [100, 98, 98, 8, 1, 7, 35, 38, 11],
  "EM Joao Kolenda Lemos": [92, 90, 98, 10, 21, 4, 26, 36, 3],
  "EM Jose Goncalves (Seu Juquinha)": [66, 64, 97, 9, 14, 5, 34, 27, 11],
  "EM Padre Zezinho": [45, 45, 100, 0, 0, 2, 29, 51, 18],
  "EM Prof Lauro Vicente de Azevedo": [45, 45, 100, 9, 7, 7, 44, 22, 11],
  "EM Profa Madalena C. S. Benjamim": [17, 16, 94, 25, 0, 0, 63, 13, 0],
  "EM Profa Maria Aparecida Arantes": [46, 41, 89, 2, 0, 12, 32, 34, 20],
  "EM Profa Maria Aparecida Camargo": [7, 7, 100, 0, 0, 29, 29, 29, 14],
  "EM Profa Maria Helena R. Vilela": [50, 49, 98, 6, 4, 6, 35, 41, 8],
  "EM Profa Maria Zara M. R. Santos": [42, 42, 100, 0, 5, 0, 33, 50, 12],
  "EM Profa Odete Correa Madureira": [51, 47, 92, 2, 11, 13, 38, 26, 11],
  "EM Profa Rachel de Aguiar Loberto": [50, 48, 96, 6, 0, 10, 21, 52, 10],
  "EM Profa Regina Celia M. S. Lima": [62, 60, 97, 3, 2, 15, 35, 38, 7],
  "EM Prof Alexandre Machado Salgado": [80, 79, 99, 8, 11, 10, 29, 29, 13],
  "EM Prof Augusto Cesar Ribeiro": [37, 36, 97, 3, 0, 17, 28, 39, 14],
  "EM Prof Elias Bargis Mathias": [92, 90, 98, 3, 14, 8, 20, 47, 8],
  "EM Prof Felix Adib Miguel": [43, 43, 100, 9, 5, 7, 30, 30, 19],
  "EM Prof Joaquim Pereira da Silva": [123, 122, 99, 3, 8, 5, 25, 31, 27],
  "EM Prof Mario de Assis Cesar": [37, 37, 100, 11, 16, 0, 27, 38, 8],
  "EM Prof Moacyr de Almeida": [16, 15, 94, 7, 0, 0, 33, 47, 13],
  "EM Prof Orlando Pires": [31, 23, 74, 4, 0, 4, 26, 57, 9],
  "EM Prof Paulo Freire": [27, 27, 100, 0, 4, 0, 4, 44, 48],
  "EM Profa Gilda Piorini Molica": [51, 49, 96, 4, 4, 12, 18, 47, 14],
  "EM Profa Isabel do Carmo Nogueira": [81, 81, 100, 0, 6, 6, 22, 51, 15],
  "EM Profa Julieta Reale Vieira": [52, 50, 96, 4, 26, 8, 26, 34, 2],
  "EM Profa Ruth Azevedo Romeiro": [41, 41, 100, 10, 27, 2, 20, 39, 2],
  "EM Profa Yvone A. Arantes Correa": [20, 19, 95, 0, 21, 5, 58, 11, 5],
  "EM Serafim Ferreira Sr Sara": [60, 60, 100, 5, 12, 5, 13, 52, 13],
  "EM Vito Ardito": [36, 36, 100, 6, 11, 3, 22, 50, 8]
};

// Transform into expected structure for simpler frontend consumption
export const processSchoolsData = (rawData: Record<string, number[]>) => {
  return Object.entries(rawData).map(([name, values]) => {
    const [previstos, avaliados, participacao, n1, n2, n3, n4, iniciante, fluente] = values;
    
    // IFL Calculation: ((N1*0)+(N2*1)+(N3*2)+(N4*4)+(Iniciante*7)+(Fluente*10))/10
    const iflValue = ((n1 * 0) + (n2 * 1) + (n3 * 2) + (n4 * 4) + (iniciante * 7) + (fluente * 10)) / 10;
    
    return {
      name,
      previstos,
      avaliados,
      participacao,
      n1, n2, n3, n4,
      iniciante,
      fluente,
      leitores: iniciante + fluente,
      ifl: (iflValue / 10).toFixed(1), // Normalized 0-10 for the display
      iflRaw: iflValue / 10,
      detailedLevels: [
        { name: "Nível 1", value: n1 },
        { name: "Nível 2", value: n2 },
        { name: "Nível 3", value: n3 },
        { name: "Nível 4", value: n4 },
        { name: "Leitor Iniciante", value: iniciante },
        { name: "Leitor Fluente", value: fluente }
      ],
      levels: [
        { name: "Pré-leitor", value: n1 + n2 + n3 + n4 },
        { name: "Iniciante", value: iniciante },
        { name: "Fluente", value: fluente }
      ]
    };
  });
};

export const MUNICIPALITY_CONFIG = {
  "Pindamonhangaba": {
    brasao: "/brasao_pinda.png",
    ifl_rede: 5.3,
    fluencia_rede: 12,
    participation_rede: 97,
    schools: processSchoolsData(RAW_DATA_PINDA),
    avgDetailed: [
      { name: "Nível 1", value: 5.0 },
      { name: "Nível 2", value: 8.0 },
      { name: "Nível 3", value: 7.0 },
      { name: "Nível 4", value: 29.0 },
      { name: "Leitor Iniciante", value: 39.0 },
      { name: "Leitor Fluente", value: 12.0 }
    ],
    porteConfig: { pequeno: 35, medio: 75 }
  }
};

export const SCHOOLS_DATA = MUNICIPALITY_CONFIG["Pindamonhangaba"].schools;
export const MUNICIPAL_AVERAGE_DETAILED = MUNICIPALITY_CONFIG["Pindamonhangaba"].avgDetailed;
