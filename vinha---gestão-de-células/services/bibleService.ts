
import { BibleBook, BibleContent } from '../types';

export const BIBLE_BOOKS: BibleBook[] = [
  // Antigo Testamento
  { name: "Gênesis", abbrev: "gn", apiKey: "genesis", chapters: 50, group: 'AT' },
  { name: "Êxodo", abbrev: "ex", apiKey: "exodus", chapters: 40, group: 'AT' },
  { name: "Levítico", abbrev: "lv", apiKey: "leviticus", chapters: 27, group: 'AT' },
  { name: "Números", abbrev: "nm", apiKey: "numbers", chapters: 36, group: 'AT' },
  { name: "Deuteronômio", abbrev: "dt", apiKey: "deuteronomy", chapters: 34, group: 'AT' },
  { name: "Josué", abbrev: "js", apiKey: "joshua", chapters: 24, group: 'AT' },
  { name: "Juízes", abbrev: "jz", apiKey: "judges", chapters: 21, group: 'AT' },
  { name: "Rute", abbrev: "rt", apiKey: "ruth", chapters: 4, group: 'AT' },
  { name: "1 Samuel", abbrev: "1sm", apiKey: "1 samuel", chapters: 31, group: 'AT' },
  { name: "2 Samuel", abbrev: "2sm", apiKey: "2 samuel", chapters: 24, group: 'AT' },
  { name: "1 Reis", abbrev: "1rs", apiKey: "1 kings", chapters: 22, group: 'AT' },
  { name: "2 Reis", abbrev: "2rs", apiKey: "2 kings", chapters: 25, group: 'AT' },
  { name: "1 Crônicas", abbrev: "1cr", apiKey: "1 chronicles", chapters: 29, group: 'AT' },
  { name: "2 Crônicas", abbrev: "2cr", apiKey: "2 chronicles", chapters: 36, group: 'AT' },
  { name: "Esdras", abbrev: "ez", apiKey: "ezra", chapters: 10, group: 'AT' },
  { name: "Neemias", abbrev: "ne", apiKey: "nehemiah", chapters: 13, group: 'AT' },
  { name: "Ester", abbrev: "et", apiKey: "esther", chapters: 10, group: 'AT' },
  { name: "Jó", abbrev: "jó", apiKey: "job", chapters: 42, group: 'AT' },
  { name: "Salmos", abbrev: "sl", apiKey: "psalms", chapters: 150, group: 'AT' },
  { name: "Provérbios", abbrev: "pv", apiKey: "proverbs", chapters: 31, group: 'AT' },
  { name: "Eclesiastes", abbrev: "ec", apiKey: "ecclesiastes", chapters: 12, group: 'AT' },
  { name: "Cantares", abbrev: "ct", apiKey: "song of solomon", chapters: 8, group: 'AT' },
  { name: "Isaías", abbrev: "is", apiKey: "isaiah", chapters: 66, group: 'AT' },
  { name: "Jeremias", abbrev: "jr", apiKey: "jeremiah", chapters: 52, group: 'AT' },
  { name: "Lamentações", abbrev: "lm", apiKey: "lamentations", chapters: 5, group: 'AT' },
  { name: "Ezequiel", abbrev: "ez", apiKey: "ezekiel", chapters: 48, group: 'AT' },
  { name: "Daniel", abbrev: "dn", apiKey: "daniel", chapters: 12, group: 'AT' },
  { name: "Oseias", abbrev: "os", apiKey: "hosea", chapters: 14, group: 'AT' },
  { name: "Joel", abbrev: "jl", apiKey: "joel", chapters: 3, group: 'AT' },
  { name: "Amós", abbrev: "am", apiKey: "amos", chapters: 9, group: 'AT' },
  { name: "Obadias", abbrev: "ob", apiKey: "obadiah", chapters: 1, group: 'AT' },
  { name: "Jonas", abbrev: "jn", apiKey: "jonah", chapters: 4, group: 'AT' },
  { name: "Miqueias", abbrev: "mq", apiKey: "micah", chapters: 7, group: 'AT' },
  { name: "Naum", abbrev: "na", apiKey: "nahum", chapters: 3, group: 'AT' },
  { name: "Habacuque", abbrev: "hc", apiKey: "habakkuk", chapters: 3, group: 'AT' },
  { name: "Sofonias", abbrev: "sf", apiKey: "zephaniah", chapters: 3, group: 'AT' },
  { name: "Ageu", abbrev: "ag", apiKey: "haggai", chapters: 2, group: 'AT' },
  { name: "Zacarias", abbrev: "zc", apiKey: "zechariah", chapters: 14, group: 'AT' },
  { name: "Malaquias", abbrev: "ml", apiKey: "malachi", chapters: 4, group: 'AT' },
  // Novo Testamento
  { name: "Mateus", abbrev: "mt", apiKey: "matthew", chapters: 28, group: 'NT' },
  { name: "Marcos", abbrev: "mc", apiKey: "mark", chapters: 16, group: 'NT' },
  { name: "Lucas", abbrev: "lc", apiKey: "luke", chapters: 24, group: 'NT' },
  { name: "João", abbrev: "jo", apiKey: "john", chapters: 21, group: 'NT' },
  { name: "Atos", abbrev: "at", apiKey: "acts", chapters: 28, group: 'NT' },
  { name: "Romanos", abbrev: "rm", apiKey: "romans", chapters: 16, group: 'NT' },
  { name: "1 Coríntios", abbrev: "1co", apiKey: "1 corinthians", chapters: 16, group: 'NT' },
  { name: "2 Coríntios", abbrev: "2co", apiKey: "2 corinthians", chapters: 13, group: 'NT' },
  { name: "Gálatas", abbrev: "gl", apiKey: "galatians", chapters: 6, group: 'NT' },
  { name: "Efésios", abbrev: "ef", apiKey: "ephesians", chapters: 6, group: 'NT' },
  { name: "Filipenses", abbrev: "fp", apiKey: "philippians", chapters: 4, group: 'NT' },
  { name: "Colossenses", abbrev: "cl", apiKey: "colossians", chapters: 4, group: 'NT' },
  { name: "1 Tessalonicenses", abbrev: "1ts", apiKey: "1 thessalonians", chapters: 5, group: 'NT' },
  { name: "2 Tessalonicenses", abbrev: "2ts", apiKey: "2 thessalonians", chapters: 3, group: 'NT' },
  { name: "1 Timóteo", abbrev: "1tm", apiKey: "1 timothy", chapters: 6, group: 'NT' },
  { name: "2 Timóteo", abbrev: "2tm", apiKey: "2 timothy", chapters: 4, group: 'NT' },
  { name: "Tito", abbrev: "tt", apiKey: "titus", chapters: 3, group: 'NT' },
  { name: "Filemom", abbrev: "fm", apiKey: "philemon", chapters: 1, group: 'NT' },
  { name: "Hebreus", abbrev: "hb", apiKey: "hebrews", chapters: 13, group: 'NT' },
  { name: "Tiago", abbrev: "tg", apiKey: "james", chapters: 5, group: 'NT' },
  { name: "1 Pedro", abbrev: "1pe", apiKey: "1 peter", chapters: 5, group: 'NT' },
  { name: "2 Pedro", abbrev: "2pe", apiKey: "2 peter", chapters: 3, group: 'NT' },
  { name: "1 João", abbrev: "1jo", apiKey: "1 john", chapters: 5, group: 'NT' },
  { name: "2 João", abbrev: "2jo", apiKey: "2 john", chapters: 1, group: 'NT' },
  { name: "3 João", abbrev: "3jo", apiKey: "3 john", chapters: 1, group: 'NT' },
  { name: "Judas", abbrev: "jd", apiKey: "jude", chapters: 1, group: 'NT' },
  { name: "Apocalipse", abbrev: "ap", apiKey: "revelation", chapters: 22, group: 'NT' },
];

export const bibleReaderService = {
  async getChapter(bookApiKey: string, chapter: number): Promise<BibleContent> {
    const cacheKey = `bible_cache_${bookApiKey.replace(/\s+/g, '_')}_${chapter}`;
    
    const cached = localStorage.getItem(cacheKey);
    if (cached) {
      try {
        return JSON.parse(cached);
      } catch (e) {
        localStorage.removeItem(cacheKey);
      }
    }

    try {
      const response = await fetch(`https://bible-api.com/${encodeURIComponent(bookApiKey)}+${chapter}?translation=almeida`);
      if (!response.ok) throw new Error('Bible API request failed');
      
      const data = await response.json();
      
      const content: BibleContent = {
        book_name: data.reference.split(' ')[0],
        chapter: chapter,
        verses: data.verses.map((v: any) => ({
          chapter: v.chapter,
          verse: v.verse,
          text: v.text
        }))
      };

      localStorage.setItem(cacheKey, JSON.stringify(content));
      return content;
    } catch (error) {
      console.error("Bible fetch error:", error);
      throw error;
    }
  }
};
