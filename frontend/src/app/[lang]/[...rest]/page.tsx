import { notFound } from "next/navigation";

/** URL tak dikenal di bawah /[lang] → halaman 404 berbahasa sesuai URL. */
export default function CatchAll() {
  notFound();
}
