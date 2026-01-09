export type Neo = {
  name: string;
  size_meters: number | null;
  miss_distance_km: number | null;
  relative_velocity_kph: number | null;
};

export type ApiResponse = {
  date: string;
  objects: Neo[];
};

export type SortKey =
  | "size_meters"
  | "miss_distance_km"
  | "relative_velocity_kph";
