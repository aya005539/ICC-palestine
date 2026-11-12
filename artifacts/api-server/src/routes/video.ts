import { Router } from "express";
import { ObjectStorageService } from "../lib/objectStorage";

const router = Router();
router.get(["/media/icc-palestine.mp4", "/media/launch-videos/:filename"], async (req, res) => {
  const filename = req.params.filename;
  if (filename && (typeof filename !== "string" || !["1.mp4", "2.mp4", "3.mp4"].includes(filename))) {
    res.sendStatus(404); return;
  }
  try {
    const file = await new ObjectStorageService().searchPublicObject(filename ? `launch-videos/${filename}` : "icc-palestine.mp4");
    if (!file) { res.status(404).end(); return; }
    const [meta] = await file.getMetadata();
    const size = Number(meta.size);
    res.set({ "Content-Type": "video/mp4", "Accept-Ranges": "bytes", "Cache-Control": "public, max-age=3600" });
    let start = 0;
    let end = size - 1;
    if (req.headers.range) {
      const match = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range);
      if (!match || (!match[1] && !match[2])) {
        res.status(416).set("Content-Range", `bytes */${size}`).end(); return;
      }
      start = match[1] ? Number(match[1]) : Math.max(0, size - Number(match[2]));
      end = match[1] && match[2] ? Math.min(Number(match[2]), size - 1) : size - 1;
      if (start > end || start >= size) {
        res.status(416).set("Content-Range", `bytes */${size}`).end(); return;
      }
      res.status(206).set("Content-Range", `bytes ${start}-${end}/${size}`);
    }
    res.set("Content-Length", String(end - start + 1));
    if (req.method === "HEAD") { res.end(); return; }
    const stream = file.createReadStream({ start, end });
    stream.on("error", (err) => {
      req.log.error({ err }, "Video stream failed");
      if (!res.headersSent) res.status(500).end(); else res.destroy();
    });
    res.on("close", () => stream.destroy());
    stream.pipe(res);
  } catch (err) {
    req.log.error({ err }, "Video unavailable");
    if (!res.headersSent) res.status(503).end();
  }
});
export default router;
