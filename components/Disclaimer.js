// components/Disclaimer.js
import Link from "next/link";

const variants = {
  editor: {
    className:
      "mt-12 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-800 text-left",
    text: (
      <>
        <strong>Review before use:</strong>{" "}
        This worksheet was generated automatically and may contain errors.
        Please review it carefully before using it in your classroom. You are
        responsible for confirming its accuracy and appropriateness for your
        students and school guidelines. See{" "}
        <Link href="/tos" className="underline hover:text-amber-950">
          Terms
        </Link>
        .
      </>
    ),
  },
};

export default function Disclaimer({ variant = "editor" }) {
  const { className, text } = variants[variant] ?? variants.editor;
  return <div className={className}>{text}</div>;
}