"use client";

import { useEffect, useRef, useState } from "react";

// Warna resmi brand platform yang sudah/akan dijual — biar admin gak perlu
// cari tau hex-nya sendiri. Hanya isi yang hex-nya pasti/terverifikasi;
// platform baru yang belum ada di sini tetap bisa pakai input hex manual.
const BRAND_COLORS: { name: string; hex: string }[] = [
  { name: "Netflix", hex: "#e50914" },
  { name: "Disney+ Hotstar", hex: "#113ccf" },
  { name: "HBO Max", hex: "#6200ea" },
  { name: "Prime Video", hex: "#00a8e1" },
  { name: "Spotify", hex: "#1db954" },
  { name: "ChatGPT", hex: "#10a37f" },
  { name: "Canva", hex: "#00c4cc" },
];

// Google Docs style default palette — 10 columns, top row grayscale + pure hues,
// then 4 rows of tint/shade ramps.
const PALETTE: string[][] = [
  ["#000000", "#434343", "#666666", "#999999", "#b7b7b7", "#cccccc", "#d9d9d9", "#efefef", "#f3f3f3", "#ffffff"],
  ["#980000", "#ff0000", "#ff9900", "#ffff00", "#00ff00", "#00ffff", "#4a86e8", "#0000ff", "#9900ff", "#ff00ff"],
  ["#e6b8af", "#f4cccc", "#fce5cd", "#fff2cc", "#d9ead3", "#d0e0e3", "#c9daf8", "#cfe2f3", "#d9d2e9", "#ead1dc"],
  ["#dd7e6b", "#ea9999", "#f9cb9c", "#ffe599", "#b6d7a8", "#a2c4c9", "#a4c2f4", "#9fc5e8", "#b4a7d6", "#d5a6bd"],
  ["#cc4125", "#e06666", "#f6b26b", "#ffd966", "#93c47d", "#76a5af", "#6d9eeb", "#6fa8dc", "#8e7cc3", "#c27ba0"],
  ["#a61c00", "#cc0000", "#e69138", "#f1c232", "#6aa84f", "#45818e", "#3c78d8", "#3d85c6", "#674ea7", "#a64d79"],
  ["#85200c", "#990000", "#b45309", "#bf9000", "#38761d", "#134f5c", "#1155cc", "#0b5394", "#351c75", "#741b47"],
];

function isValidHex(value: string) {
  return /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(value.trim());
}

export default function ColorPicker({
  name,
  defaultValue,
}: {
  name: string;
  defaultValue?: string;
}) {
  const [color, setColor] = useState(defaultValue ?? "");
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function handleClick(e: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [open]);

  const swatchColor = isValidHex(color) ? color : "#ffffff";

  return (
    <div ref={wrapperRef} className="relative">
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Pilih warna"
          className="shrink-0 w-10 h-10 rounded-lg border border-border overflow-hidden"
          style={{ backgroundColor: swatchColor }}
        >
          {!isValidHex(color) && (
            <span className="block w-full h-full bg-[repeating-conic-gradient(#ccc_0%_25%,#fff_0%_50%)] bg-size-[10px_10px]" />
          )}
        </button>
        <input
          id={name}
          name={name}
          type="text"
          required
          value={color}
          onChange={(e) => setColor(e.target.value)}
          onFocus={() => setOpen(true)}
          placeholder="#e50914"
          className="w-full bg-surface-2 border border-border rounded-lg px-4 py-2 text-text placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors font-mono text-sm"
        />
      </div>

      {open && (
        <div className="absolute z-20 mt-2 p-3 bg-surface border border-border rounded-lg shadow-xl w-max max-w-xs">
          <p className="text-xs text-muted mb-2">Brand Platform</p>
          <div className="flex flex-wrap gap-1.5 mb-3 pb-3 border-b border-border">
            {BRAND_COLORS.map((brand) => {
              const selected = isValidHex(color) && color.toLowerCase() === brand.hex.toLowerCase();
              return (
                <button
                  key={brand.hex}
                  type="button"
                  title={`${brand.name} — ${brand.hex}`}
                  onClick={() => {
                    setColor(brand.hex);
                    setOpen(false);
                  }}
                  className={`flex items-center gap-1.5 pl-1 pr-2 py-1 rounded-full border transition-colors ${
                    selected ? "border-blue-500 bg-blue-500/10" : "border-border hover:border-blue-500"
                  }`}
                >
                  <span
                    className="w-4 h-4 rounded-full border border-black/10 shrink-0 flex items-center justify-center"
                    style={{ backgroundColor: brand.hex }}
                  >
                    {selected && <span className="text-[9px] text-white drop-shadow">✓</span>}
                  </span>
                  <span className="text-xs text-text whitespace-nowrap">{brand.name}</span>
                </button>
              );
            })}
          </div>

          <p className="text-xs text-muted mb-2">Default</p>
          <div className="grid grid-flow-col grid-rows-7 gap-1">
            {PALETTE.map((row, ri) =>
              row.map((hex, ci) => {
                const selected = color.toLowerCase() === hex.toLowerCase();
                return (
                  <button
                    key={`${ri}-${ci}`}
                    type="button"
                    title={hex}
                    onClick={() => {
                      setColor(hex);
                      setOpen(false);
                    }}
                    className={`w-5 h-5 rounded-full border hover:scale-110 transition-transform relative ${
                      selected ? "border-2 border-blue-500 ring-1 ring-blue-500 ring-offset-1 ring-offset-surface" : "border-black/10"
                    }`}
                    style={{ backgroundColor: hex }}
                  >
                    {selected && (
                      <span className="absolute inset-0 flex items-center justify-center text-[10px] text-white mix-blend-difference">
                        ✓
                      </span>
                    )}
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}
