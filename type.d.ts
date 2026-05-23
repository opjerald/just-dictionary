export interface Definition {
  word:      string;
  phonetic:  string;
  phonetics: Phonetic[];
  origin:    string;
  meanings:  Meaning[];
}

export interface Meaning {
  partOfSpeech: string;
  definitions:  DefinitionElement[];
}

export interface DefinitionElement {
  definition: string;
  example:    string;
  synonyms:   any[];
  antonyms:   any[];
}

export interface Phonetic {
  text:   string;
  audio?: string;
}

export interface NoDefinition {
  title:      string;
  message:    string;
  resolution: string;
}
