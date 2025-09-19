export interface Album {
  id: number;
  coupleName: string;
  coverImage: string;
  description: string;
  photos: string[];
}

export interface Photo {
  id: number;
  photos: string;
}
