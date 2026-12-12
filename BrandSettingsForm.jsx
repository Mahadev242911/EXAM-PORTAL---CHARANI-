"use client";

import { useState, useRef } from "react";
import { useBrand } from "@/context/BrandContext";
import { extractDominantColors } from "@/lib/colorExtractor";

export default function BrandSettingsForm() {
  const { logoUrl, companyName, themePalette, activeTheme, updateBrand } = useBrand();

  // Local preview state (only committed on Save)
  const [previewLogo, setPreviewLogo] = useState(logoUrl);
  const [previewName, setPreviewName] = useState(companyName);
  const [previewPalette, setPreviewPalette] = useState(themePalette);
  const [previewTheme, setPreviewTheme] = useState(activeTheme);
  const [isExtracting, setIsExtracting] = useState(false);
  const [saved, setSaved] = useState(false);
  const fileInputRef = useRef(null);

  const handleLogoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsExtracting(true);

    // Create a local object URL for preview
    const objectUrl = URL.createObjectURL(file);

    // Convert to base64 so it survives page refreshes
    const reader = new FileReader();
    reader.onload = async (ev) => {
      const base64 = ev.target.result;
      setPreviewLogo(base64);

      // Extract dominant colors from the file
      const colors = await extractDominantColors(file, 4);
      setPreviewPalette(colors);
      setPreviewTheme(colors[0]);
      setIsExtracting(false);
    };
    reader.readAsDataURL(file);
  };

  const handleSave = () => {
    updateBrand({
      logoUrl: previewLogo,
      companyName: previewName,
      themePalette: previewPalette,
      activeTheme: previewTheme,
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div
      style={{ borderLeft: `4px solid ${previewTheme}` }}
      className="bg-white rounded-xl shadow-lg p-6 max-w-xl w-full"
    >
      <h2 className="text-xl font-bold mb-5 text-gray-800">🎨 Brand Settings</h2>

      {/* ── Logo Upload ── */}
      <div className="mb-5">
        <label className="block text-sm font-semibold text-gray-600 mb-2">
          Company Logo
        </label>
        <div className="flex items-center gap-4">
          <img
            src={previewLogo}
            alt="logo preview"
            className="w-16 h-16 object-contain rounded-full border-2"
            style={{ borderColor: previewTheme }}
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            className="px-4 py-2 text-sm font-medium rounded-lg border-2 transition-all"
            style={{
              borderColor: previewTheme,
              color: previewTheme,
            }}
          >
            {isExtracting ? "Extracting colors…" : "Upload new logo"}
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleLogoUpload}
          />
        </div>
      </div>

      {/* ── Company Name ── */}
      <div className="mb-5">
        <label className="block text-sm font-semibold text-gray-600 mb-2">
          Company Name
        </label>
        <input
          type="text"
          value={previewName}
          onChange={(e) => setPreviewName(e.target.value)}
          className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 transition-all"
          style={{ "--tw-ring-color": previewTheme }}
          placeholder="Enter company name"
        />
      </div>

      {/* ── Theme Color Palette ── */}
      {previewPalette.length > 0 && (
        <div className="mb-5">
          <label className="block text-sm font-semibold text-gray-600 mb-2">
            Theme Color{" "}
            {previewPalette.length > 1 && (
              <span className="font-normal text-gray-400">
                – {previewPalette.length} colors detected, click to select
              </span>
            )}
          </label>
          <div className="flex gap-3 flex-wrap">
            {previewPalette.map((color, idx) => (
              <button
                key={idx}
                onClick={() => setPreviewTheme(color)}
                title={color}
                className="w-10 h-10 rounded-full border-4 transition-all hover:scale-110"
                style={{
                  backgroundColor: color,
                  borderColor:
                    previewTheme === color ? "#fff" : "transparent",
                  outline:
                    previewTheme === color
                      ? `3px solid ${color}`
                      : "none",
                  transform: previewTheme === color ? "scale(1.15)" : "scale(1)",
                }}
              />
            ))}
          </div>
          <p className="text-xs text-gray-400 mt-1">
            Active: <span className="font-mono">{previewTheme}</span>
          </p>
        </div>
      )}

      {/* ── Live Header Preview ── */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-gray-600 mb-2">
          Header Preview
        </label>
        <div
          className="flex items-center gap-3 p-3 rounded-lg"
          style={{ backgroundColor: previewTheme }}
        >
          <img
            src={previewLogo}
            alt="preview"
            className="w-10 h-10 object-contain rounded-full border-2 border-white"
          />
          <span className="text-white font-bold text-base">
            {previewName || "Company Name"}
          </span>
        </div>
      </div>

      {/* ── Save Button ── */}
      <button
        onClick={handleSave}
        className="w-full py-2.5 rounded-lg text-white font-semibold text-sm transition-all hover:opacity-90 active:scale-95"
        style={{ backgroundColor: previewTheme }}
      >
        {saved ? "✓ Saved!" : "Save Brand Settings"}
      </button>
    </div>
  );
}
