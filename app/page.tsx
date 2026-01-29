"use client";

import { motion } from "framer-motion";
import { useRef, useState } from "react";

export default function LoveLetter() {
  const PASSWORD = "tanisha mehta";

  const [unlocked, setUnlocked] = useState(false);
  const [input, setInput] = useState("");
  const [error, setError] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const toggleMusic = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }

    setIsPlaying(!isPlaying);
  };

  return (
    <>
      {!unlocked ? (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-rose-50 to-pink-50 px-6">
          <div className="bg-white rounded-3xl shadow-lg p-10 max-w-sm w-full text-center">
            <p className="text-2xl text-rose-700 mb-6">Private</p>

            <input
              type="password"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Enter password"
              className="w-full border border-rose-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-rose-300"
            />

            {error && (
              <p className="text-sm text-red-500 mt-3">Incorrect password</p>
            )}

            <button
              onClick={() => {
                if (input === PASSWORD) {
                  setUnlocked(true);
                  setError(false);
                } else {
                  setError(true);
                }
              }}
              className="mt-6 w-full bg-rose-600 text-white py-3 rounded-xl hover:bg-rose-700 transition"
            >
              Enter
            </button>
          </div>
        </div>
      ) : (
        <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-amber-50 flex justify-center px-6 py-16">
          <div className="max-w-2xl w-full text-center">
            <audio ref={audioRef} src="/music/song.mp3" loop />

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="text-4xl md:text-5xl font-light text-rose-700 mb-2"
            >
              For you — always.
            </motion.h1>
            <p className="text-sm text-rose-400 mb-6">for Tanisha</p>

            <button
              onClick={toggleMusic}
              className="mb-10 text-sm text-rose-600 underline"
            >
              {isPlaying ? "Pause music" : "Play music"}
            </button>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 1 }}
              className="space-y-6 text-lg text-rose-900"
            >
              <p>
                Tanisha, I don’t know when it happened — I just know it did.
                Somewhere between conversations, silence, laughter, and calm,
                you became someone I deeply value and care about.
              </p>
              <p>
                You mean a lot to me. I’m genuinely thankful for your presence
                in my life — for your warmth, your honesty, and the comfort of
                knowing I have you.
              </p>
              <p>
                You are my bestest friend. The person I trust, laugh with, and
                feel safe around. Someone I respect deeply and always want to
                protect as a constant in my life.
              </p>
              <p>
                I’ll always be there for you — supporting you, standing by you,
                and caring for you in the way a true best friend does, without
                expectations or pressure.
              </p>
              <p>
                This is just honesty. I wanted you to know how important you are
                to me, today and always.
              </p>
            </motion.div>

            <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[1, 2, 3, 4, 5, 6, 7].map((i) => (
                <img
                  key={`photo-${i}`}
                  src={`/photos/photo${i}.jpg`}
                  alt="Memory"
                  className="h-48 w-full object-cover rounded-2xl"
                />
              ))}
            </div>

            <div className="mt-16">
              <p className="text-xl text-rose-800">Always yours,</p>
              <p className="text-2xl font-light text-rose-900 mt-2">Tanay</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
