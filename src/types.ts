export type Phare = {
  id: string;
  nom: string;
  commune: string;
  departement: string;
  hauteur: number;
  description: string;
  latitude: number;
  longitude: number;
  imageUrl: string;
};

export type Capture = {
  id: number;
  phareId: string;
  uri: string;
  date: string;
};

export type PharesStackParamList = {
  PharesList: undefined;
  PharesDetail: { phare: Phare };
  CameraScreen: { phareId: string };
};