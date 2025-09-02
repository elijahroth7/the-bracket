import React, { useState } from "react";

export default function PortraitBattleApp() {
  const [images, setImages] = useState([]);
  const [queue, setQueue] = useState([]);
  const [currentPair, setCurrentPair] = useState([]);

  // Handle image upload
  const handleUpload = (event) => {
    const files = Array.from(event.target.files);
    const urls = files.map((file) => ({
      url: URL.createObjectURL(file),
    }));
    setImages(urls);
    if (urls.length >= 2) {
      // Initialize queue for tournament style
      const shuffled = [...urls].sort(() => Math.random() - 0.5);
      setQueue(shuffled.slice(2));
      setCurrentPair(shuffled.slice(0, 2));
    }
  };

  // Handle click on an image (winner moves on)
  const handleClick = (chosen) => {
    if (queue.length > 0) {
      const next = queue[0];
      setQueue(queue.slice(1));
      setCurrentPair([chosen, next]);
    } else {
      // Tournament ends, show only the winner
      setCurrentPair([chosen]);
    }
  };

  return (
    <div className="flex flex-col items-center p-6 min-h-screen bg-gray-100">
      <h1 className="text-2xl font-bold mb-4">Portrait Tournament</h1>

      {/* Upload */}
      <input
        type="file"
        multiple
        accept="image/*"
        onChange={handleUpload}
        className="mb-6"
      />

      {/* Image Pair */}
      {currentPair.length > 0 && (
        <div className={`grid gap-6 w-full max-w-2xl ${currentPair.length === 2 ? "grid-cols-2" : "grid-cols-1"}`}>
          {currentPair.map((img, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center cursor-pointer"
              onClick={() => currentPair.length === 2 && handleClick(img)}
            >
              <img
                src={img.url}
                alt="portrait"
                className="rounded-2xl shadow-lg hover:scale-105 transition-transform"
              />
            </div>
          ))}
        </div>
      )}

      {currentPair.length === 1 && (
        <p className="mt-6 text-lg font-semibold">Winner!</p>
      )}
    </div>
  );
}
