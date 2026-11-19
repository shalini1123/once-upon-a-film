import { Router, type IRouter } from "express";
import { getStudioMediaFile } from "../lib/mediaStorage";

const router: IRouter = Router();
const films = new Set([
  "showreel.mp4", "showreel-framed.mp4", "showreel-nine-films.mp4", "fitness.mp4", "vidya-screening.mp4", "retakes.mp4",
  "dlf.mp4", "samsung.mp4", "zindaginama.mp4", "hindustani.mp4", "blenders-pride.mp4",
  "tata-tigor.mp4", "idee-eyewear.mp4", "spykar-women.mp4", "cinthol-summer-fresh.mp4",
  "syska-led.mp4", "yepme-watches.mp4", "rock-it.mp4",
  "zee-sargam.mp4", "when-im-alone.mp4",
  "lovesutra.mp4", "changemakers.mp4",
  "isuzu.mp4", "raymond.mp4", "hornbill.mp4",
]);
const sizes = new Map<string, number>();

router.get("/media/:filename", async (req, res): Promise<void> => {
  const filename = String(req.params.filename);
  if (!films.has(filename)) {
    res.status(404).json({ error: "Film not found" });
    return;
  }
  try {
    const file = getStudioMediaFile(filename);
    let size = sizes.get(filename);
    if (size === undefined) {
      const [metadata] = await file.getMetadata();
      size = Number(metadata.size);
      if (!Number.isSafeInteger(size) || size <= 0) throw new Error("Invalid media size");
      sizes.set(filename, size);
    }
    res.set({
      "Content-Type": "video/mp4",
      "Accept-Ranges": "bytes",
      "Cache-Control": "public, max-age=86400",
      "X-Content-Type-Options": "nosniff",
    });
    let start = 0;
    let end = size - 1;
    const range = req.headers.range;
    if (range) {
      const match = /^bytes=(\d*)-(\d*)$/.exec(range);
      if (!match || (!match[1] && !match[2])) {
        res.set("Content-Range", `bytes */${size}`).sendStatus(416);
        return;
      }
      if (!match[1]) {
        start = Math.max(0, size - Number(match[2]));
      } else {
        start = Number(match[1]);
        if (match[2]) end = Math.min(Number(match[2]), size - 1);
      }
      if (!Number.isSafeInteger(start) || !Number.isSafeInteger(end) || start < 0 || start > end || start >= size) {
        res.set("Content-Range", `bytes */${size}`).sendStatus(416);
        return;
      }
      res.status(206).set("Content-Range", `bytes ${start}-${end}/${size}`);
    }
    res.set("Content-Length", String(end - start + 1));
    if (req.method === "HEAD") {
      res.end();
      return;
    }
    const stream = file.createReadStream({ start, end });
    res.on("close", () => stream.destroy());
    stream.on("error", (err) => {
      req.log.error({ err, filename }, "Film stream failed");
      if (!res.headersSent) res.status(503).json({ error: "Film temporarily unavailable" });
      else res.destroy();
    });
    stream.pipe(res);
  } catch (err) {
    req.log.error({ err, filename }, "Film storage unavailable");
    res.status(503).json({ error: "Film temporarily unavailable" });
  }
});

export default router;
