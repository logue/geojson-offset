import type { Feature, FeatureCollection, Geometry } from 'geojson';

export type GeoJsonValue = Geometry | Feature<Geometry | null> | FeatureCollection<Geometry | null>;
