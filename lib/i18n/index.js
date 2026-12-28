// One dictionary per language. New language: add the file here and its code to LANGS in lib/site.js.
import de from "./de.json";
import en from "./en.json";
import id from "./id.json";
import zh from "./zh.json";

const TEXT = { id, en, de, zh };

export const textFor = (lang) => TEXT[lang];
