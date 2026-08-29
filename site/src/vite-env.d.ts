/// <reference types="vite/client" />

/** Definido em vite.config.ts. Verdadeiro no build de arquivo único usado
 *  para publicar o rascunho, onde recursos externos ficam bloqueados. */
declare const __SINGLEFILE__: boolean;
