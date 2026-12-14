// Kinds of entries, how many of each are in the atlas, and the fields each can be grouped by
const EDU_TYPES = {
  novel: { n: "Novels and famous books", count: 4463, min: 12, person: 0, f: ["Author", "Publisher", "Series", "Language", "Awards"] },
  series: { n: "Book series", count: 247, min: 6, person: 0, f: ["Author", "Publisher"] },
  poem: { n: "Poems and epics", count: 839, min: 6, person: 0, f: ["Author", "Language"] },
  play: { n: "Plays", count: 924, min: 6, person: 0, f: ["Author", "Language"] },
  story: { n: "Short stories and novellas", count: 1592, min: 5, person: 0, f: ["Author", "Language"] },
  character: { n: "Book characters", count: 1396, min: 6, person: 0, f: ["Appears in", "Created by"] },
  genre: { n: "Literary genres", count: 497, min: 6, person: 0, f: [] },
  award: { n: "Literary prizes", count: 552, min: 5, person: 0, f: ["Presented by"] },
  publisher: { n: "Publishers", count: 368, min: 8, person: 0, f: ["Founded by", "Headquarters", "Owner"] },
  novelist: { n: "Novelists", count: 1437, min: 30, person: 1, f: ["Notable works", "Awards", "Movement"] },
  poet: { n: "Poets", count: 2211, min: 30, person: 1, f: ["Notable works", "Awards", "Movement"] },
  playwright: { n: "Playwrights", count: 1207, min: 25, person: 1, f: ["Notable works", "Awards"] },
  kids: { n: "Children's authors", count: 961, min: 15, person: 1, f: ["Notable works", "Awards"] }
};
