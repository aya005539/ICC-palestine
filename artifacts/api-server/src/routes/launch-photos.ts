import { Router } from "express";
import { ObjectStorageService } from "../lib/objectStorage";

const router = Router();
const photos = new Set(["71.webp", "72.webp", "73.webp", "74.webp", "75.webp"]);
router.get("/media/launch/:filename", async (req, res) => {
  if (!photos.has(req.params.filename)) { res.sendStatus(404); return; }
  try {
    const file = await new ObjectStorageService().searchPublicObject(`launch/${req.params.filename}`);
    if (!file) { res.sendStatus(404); return; }
    const [meta] = await file.getMetadata();
    res.set({
      "Content-Type": "image/webp",
      "Content-Length": String(meta.size),
      "Cache-Control": "public, max-age=86400",
      "X-Content-Type-Options": "nosniff",
    });
    if (req.method === "HEAD") { res.end(); return; }
    const stream = file.createReadStream();
    stream.on("error", (err) => {
      req.log.error({ err }, "Launch photo stream failed");
      if (!res.headersSent) res.sendStatus(503); else res.destroy();
    });
    res.on("close", () => stream.destroy());
    stream.pipe(res);
  } catch (err) {
    req.log.error({ err }, "Launch photo unavailable");
    if (!res.headersSent) res.sendStatus(503);
  }
});
export default router;
