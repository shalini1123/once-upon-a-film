import { readdir, mkdir, copyFile, writeFile, stat } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { getStudioMediaFile } from "../src/lib/mediaStorage.ts";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const uploads = path.join(root, "attached_assets");
const generated = path.join(root, "generated-artifacts/studio-media");
const publicMedia = path.join(root, "artifacts/once-upon-a-film/public/media");
await mkdir(generated, { recursive: true });
await mkdir(publicMedia, { recursive: true });
const sources = await readdir(uploads);
const films = [
  ["fitness", "Can_Fitness", 8],
  ["vidya-screening", "Vidya_Balan_Goes", 3],
  ["retakes", "Life_Mein", 6],
  ["dlf", "dlf_mall", 8],
  ["samsung", "sahid_kapoor", 1],
  ["zindaginama", "Zindaginama", 9],
  ["hindustani", "yt1s.com", 18],
  ["isuzu", "ISUZU", 4],
  ["raymond", "Raymond", 5],
  ["hornbill", "Prmo_edit", 6],
];
function ffmpeg(args) {
  const result = spawnSync("ffmpeg", ["-hide_banner", "-loglevel", "error", "-y", ...args], { stdio: "inherit" });
  if (result.status !== 0) throw new Error("Film processing failed");
}

for (const [prefix, target] of [
  ["ONCE-Final", "logo.jpg"],
  ["Shalini_Poddar_1", "shalini-1.jpeg"],
  ["Shalini_Poddar_2", "shalini-2.jpeg"],
]) {
  await copyFile(path.join(uploads, sources.find((name) => name.startsWith(prefix))), path.join(publicMedia, target));
}

for (const [id, prefix, offset] of films) {
  const source = path.join(uploads, sources.find((name) => name.startsWith(prefix) && name.endsWith(".mp4")));
  ffmpeg(["-ss", String(offset), "-i", source, "-frames:v", "1", "-vf", "scale=1280:-2", "-q:v", "3", path.join(publicMedia, `${id}.jpg`)]);
  ffmpeg(["-ss", String(offset), "-i", source, "-t", "6", "-an", "-vf", "scale=1280:720:force_original_aspect_ratio=increase,crop=1280:720,setsar=1,fps=25", "-c:v", "libx264", "-preset", "veryfast", "-crf", "25", "-pix_fmt", "yuv420p", "-threads", "2", path.join(generated, `${id}-clip.mp4`)]);
  const file = getStudioMediaFile(`${id}.mp4`);
  const [exists] = await file.exists();
  if (!exists) {
    // Original films stay in durable storage and are only fetched on demand.
    await file.bucket.upload(source, { destination: file.name, resumable: false, metadata: { contentType: "video/mp4", cacheControl: "public,max-age=86400" } });
  }
  process.stdout.write(`Prepared ${id}\n`);
}
await writeFile(path.join(generated, "concat.txt"), films.map(([id]) => `file '${id}-clip.mp4'`).join("\n"));
const reel = path.join(generated, "showreel.mp4");
ffmpeg(["-f", "concat", "-safe", "0", "-i", path.join(generated, "concat.txt"), "-c", "copy", "-movflags", "+faststart", reel]);
const target = getStudioMediaFile("showreel.mp4");
await target.bucket.upload(reel, { destination: target.name, resumable: false, metadata: { contentType: "video/mp4", cacheControl: "public,max-age=86400" } });
process.stdout.write(`Uploaded 60-second showreel (${Math.round((await stat(reel)).size / 1024 / 1024 * 10) / 10} MB)\n`);
