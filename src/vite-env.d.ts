/// <reference types="vite/client" />
import type {} from '@react-three/fiber';

interface ImportMetaEnv {
  readonly VITE_FORMSPREE_ID?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
