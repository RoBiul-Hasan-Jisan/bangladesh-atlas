export interface Summary {
  slug: string; name: string; bn: string; division: string; divisionBn: string;
  areaKm2: number; population: number; upazilaCount: number; unionCount: number;
  outline: string; center: [number, number]; lat: number; lon: number;
}
export interface Union { name: string; bn: string }
export interface Upazila {
  id: string; name: string; bn: string; areaKm2: number | null; website: string;
  isNew: boolean; parent: string | null; mapped: boolean; unions: Union[];
}
export interface Shape { upazilaId: string | null; name: string; d: string }
export interface District {
  slug: string; name: string; bn: string; division: string; divisionBn: string;
  areaKm2: number; population: number; established: number; lat: number; lon: number; website: string;
  cityCorporations: { name: string; bn: string }[];
  upazilas: Upazila[]; neighbours: string[];
  outline: string; center: [number, number]; viewBox: string; shapes: Shape[];
}
