export const CAMPANA = "2025/2026";

export interface Establecimiento {
  nombre: string;
  localidad: string;
  provincia: string;
  hectareas: number;
  cultivos: {
    cultivo: string;
    hectareas: number;
    rinde: number; // qq/ha
    produccion: number; // toneladas
  }[];
}

export interface CultivoResumen {
  nombre: string;
  hectareas: number;
  rindePromedio: number;
  produccionTn: number;
  rindeZonaNucleo: number; // promedio regional for comparison
  variacionAnual: number; // % vs campaña anterior
}

export const establecimientos: Establecimiento[] = [
  {
    nombre: "La Esperanza",
    localidad: "Pergamino",
    provincia: "Buenos Aires",
    hectareas: 850,
    cultivos: [
      { cultivo: "Soja", hectareas: 380, rinde: 42.1, produccion: 1599.8 },
      { cultivo: "Maiz", hectareas: 320, rinde: 108.4, produccion: 3468.8 },
      { cultivo: "Trigo", hectareas: 150, rinde: 46.2, produccion: 693.0 },
    ],
  },
  {
    nombre: "San Martin",
    localidad: "Venado Tuerto",
    provincia: "Santa Fe",
    hectareas: 1200,
    cultivos: [
      { cultivo: "Soja", hectareas: 520, rinde: 39.7, produccion: 2064.4 },
      { cultivo: "Maiz", hectareas: 420, rinde: 101.2, produccion: 4250.4 },
      { cultivo: "Trigo", hectareas: 260, rinde: 43.8, produccion: 1138.8 },
    ],
  },
  {
    nombre: "El Porvenir",
    localidad: "Marcos Juarez",
    provincia: "Cordoba",
    hectareas: 680,
    cultivos: [
      { cultivo: "Soja", hectareas: 290, rinde: 40.6, produccion: 1177.4 },
      { cultivo: "Maiz", hectareas: 230, rinde: 97.3, produccion: 2237.9 },
      { cultivo: "Girasol", hectareas: 160, rinde: 23.8, produccion: 380.8 },
    ],
  },
  {
    nombre: "Don Ernesto",
    localidad: "Rufino",
    provincia: "Santa Fe",
    hectareas: 940,
    cultivos: [
      { cultivo: "Soja", hectareas: 410, rinde: 43.2, produccion: 1771.2 },
      { cultivo: "Maiz", hectareas: 280, rinde: 106.8, produccion: 2990.4 },
      { cultivo: "Trigo", hectareas: 110, rinde: 45.1, produccion: 496.1 },
      { cultivo: "Girasol", hectareas: 140, rinde: 24.6, produccion: 344.4 },
    ],
  },
];

export const cultivosResumen: CultivoResumen[] = [
  {
    nombre: "Soja",
    hectareas: 1600,
    rindePromedio: 41.3,
    produccionTn: 6612.8,
    rindeZonaNucleo: 38.5,
    variacionAnual: 7.2,
  },
  {
    nombre: "Maiz",
    hectareas: 1250,
    rindePromedio: 103.7,
    produccionTn: 12947.5,
    rindeZonaNucleo: 96.0,
    variacionAnual: 4.8,
  },
  {
    nombre: "Trigo",
    hectareas: 520,
    rindePromedio: 44.8,
    produccionTn: 2327.9,
    rindeZonaNucleo: 41.2,
    variacionAnual: -2.1,
  },
  {
    nombre: "Girasol",
    hectareas: 300,
    rindePromedio: 24.1,
    produccionTn: 725.2,
    rindeZonaNucleo: 22.8,
    variacionAnual: 11.4,
  },
];

export const evolucionAnual = [
  { campana: "2021/22", produccionTotal: 18240, rindePromedio: 34.6 },
  { campana: "2022/23", produccionTotal: 14870, rindePromedio: 28.2 },
  { campana: "2023/24", produccionTotal: 19650, rindePromedio: 37.1 },
  { campana: "2024/25", produccionTotal: 21380, rindePromedio: 40.3 },
  { campana: "2025/26", produccionTotal: 22613, rindePromedio: 42.8 },
];

export const totalHectareas = 3670;
export const totalProduccionTn = 22613.4;
export const rindePromedioGeneral = 42.8;
export const cantidadEstablecimientos = 4;
