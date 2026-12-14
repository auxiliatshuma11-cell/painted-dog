import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const BASE =
  "https://images.squarespace-cdn.com/content/v1/5a3e0bf3c027d8dd95186978/";
const OUT = "public/pdc-team-images";

const images = [
  ["banner-pdc-team.jpg", "399835be-a753-4fc9-9500-156dde15c405/PDC+Team.jpg"],
  ["peter-blinston.jpg", "fe65f20f-074b-47dd-aab1-044203d4802d/Peter+Blinston.JPG"],
  ["david-kuvawoga.jpg", "1524729775207-N0LFODM1SLEFXLQLZXUE/David+Kuvawoga.JPG"],
  ["wilton-nsimango.jpg", "c7ef04e1-d8ec-4796-8fc2-a4a6cf5d67b1/Wilton+Nsimango.jpeg"],
  ["enock-zulu.jpg", "1524654126797-FS1PH8TFTQLNSCXWYUNB/Enock+Zulu.JPG"],
  ["emma-mlilo.jpg", "552be337-189a-4c38-9eb3-8d861a1c80a4/Emma1+2.JPG"],
  ["wendy-blakeley.jpg", "1525328065004-EDU6DHQDMYNHSXNXZWAY/wendy+by+MP+feb.+2005.jpg"],
  ["agnes-ncube.jpg", "1524655237534-005T3SB57K825IJVUPIF/Agnes+Ncube.JPG"],
  ["doubt-nkomo.jpg", "1524655552557-S5IJ1Y59Y5O4QPOUH6SH/Doubt+Nkomo.JPG"],
  ["jealous-mpofu.jpg", "1524656381507-GE04P0ACUGSMT97HIWT7/Jealous+Mpofu+Chief+Tracker.jpg"],
  ["last-marozhe.jpg", "1524658302726-L3FWL7JK7L5I0HVR722S/Last+Marozhe.JPG"],
  ["maria-njamba.jpg", "1524727230280-1WLY47X5U0J7HU5A9AQ6/MAria+Njamba.JPG"],
  ["ganizani-phiri.jpg", "1524666874804-WF9LTUPTQ1T5F06C10CH/Ganizani+Phiri.JPG"],
  ["ronnie-sibanda.jpg", "610bb269-4c11-48c1-ae4f-4baa38d564b6/Ronnie.jpg"],
];

await mkdir(OUT, { recursive: true });

let ok = 0;
for (const [name, p] of images) {
  const url = `${BASE}${p}?format=1500w`;
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    await writeFile(path.join(OUT, name), Buffer.from(await res.arrayBuffer()));
    console.log("saved", name);
    ok++;
  } catch (err) {
    console.error("FAILED", name, err.message);
  }
}
console.log(`\nDone: ${ok}/${images.length} saved to ./${OUT}`);
