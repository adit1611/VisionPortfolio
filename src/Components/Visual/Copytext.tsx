"use client";
import React, { useState } from "react";
import { Button } from "../ui/button";
import { CopyCheckIcon, CopyIcon } from "lucide-react";

function Copytext({ title }: { title: string }) {
  const [hasCopied, setHasCopied] = useState(false);

  const copyToClipBoard = () => {
    if (!title) return;
    navigator.clipboard.writeText(title);
    setHasCopied(true);

    setTimeout(() => {
      setHasCopied(false);
    }, 2000);
  };

  return (
    <Button
      data-state="closed"
      className="mt-3 flex max-w-full gap-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-4xl h-[10vh] ml-5  hover:bg-stone-600"
      variant="secondary"
      onClick={copyToClipBoard}
    >
      <p className="line-clamp-1 w-[90%] max-w-full text-xl font-bold font-space-text text-mist-400 hover:text-blue-400">
        {title}
      </p>

      {!hasCopied ? (
        <CopyIcon className="text-4xl text-gray-300 hover:text-black" />
      ) : (
        <CopyCheckIcon className="text-4xl text-green-600" />
      )}
    </Button>
  );
}

export default Copytext;
