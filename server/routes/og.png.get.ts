import { OG_IMAGE_BASE64 } from "~/server/assets/ogImageBase64";

const pngBytes = Buffer.from(OG_IMAGE_BASE64, "base64");

export default defineEventHandler(() => {
  return new Response(pngBytes, {
    headers: {
      "Content-Type": "image/png",
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
});
