import { create } from 'zustand';

type GalleryStore = {
  photoUris: string[];
  addPhoto: (uri: string) => void;
  removePhoto: (index: number) => void;
};

export const useGallery = create<GalleryStore>((set) => ({
  photoUris: [],
  addPhoto: (uri) =>
    set((state) => ({ photoUris: [uri, ...state.photoUris] })),
  removePhoto: (index) =>
    set((state) => ({
      photoUris: state.photoUris.filter((_, i) => i !== index),
    })),
}));
