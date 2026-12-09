import { NextRequest, NextResponse } from "next/server";
import { put } from "@vercel/blob";
import { auth } from "@/lib/auth";
import { slugify } from "@/lib/utils";

const MAX_BYTES = 4 * 1024 * 1024; // Vercel functions accept ~4.5 MB; the admin form shrinks photos first.
const ALLOWED = ["image/jpeg", "image/png", "image/webp"];

/** Uploads one product photo to Vercel Blob and returns its public URL. Admins only. */
export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user || (session.user.role !== "ADMIN" && session.user.role !== "SUPER_ADMIN")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return NextResponse.json({ error: "Image storage isn't configured (BLOB_READ_WRITE_TOKEN missing)" }, { status: 500 });
  }

  const form = await req.formData().catch(() => null);
  const file = form?.get("file");
  if (!(file instanceof File)) return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
  if (!ALLOWED.includes(file.type)) return NextResponse.json({ error: "Use a JPG, PNG or WebP photo" }, { status: 400 });
  if (file.size > MAX_BYTES) return NextResponse.json({ error: "Photo is too large (max 4 MB)" }, { status: 400 });

  const base = slugify(file.name.replace(/\.[^.]+$/, "")) || "photo";
  const ext = file.type === "image/png" ? "png" : file.type === "image/webp" ? "webp" : "jpg";
  const blob = await put(`products/${base}.${ext}`, file, {
    access: "public",
    addRandomSuffix: true,
    contentType: file.type,
  });

  return NextResponse.json({ url: blob.url }, { status: 201 });
}
