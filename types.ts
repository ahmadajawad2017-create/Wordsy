
export interface WordData {
  word: string;
  partOfSpeech: string;
  definition: string;
  exampleSentenceA2: string;
  exampleSentenceB1: string;
  synonyms: string[];
  pronunciationIPA_US: string;
  pronunciationIPA_UK: string;
  pronunciationSimpleUS: string;
  pronunciationSimpleUK: string;
}

export interface AppState {
  searchQuery: string;
  loading: boolean;
  result: WordData | null;
  imageUrl: string | null;
  error: string | null;
}
