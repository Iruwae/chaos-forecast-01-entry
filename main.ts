import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "In 2027, banks limit withdrawals to $50 a day; a grandmother at the ATM mutters, 'Three hours in line for my own money.'";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
