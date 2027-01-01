"use client";

import { useState } from "react";

export function SaveButton() {
  const [saved, setSaved] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setSaved(!saved)}
      className="mt-3 rounded-lg border px-3 py-1"
    >
      {saved ? "Remove from saved" : "Save"}
    </button>
  );
}
