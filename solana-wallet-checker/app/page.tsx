"use client";

import { useState } from "react";
import WalletCard from "./components/WalletCard";
import InputField from "./components/InputField";
import Loader from "./components/Loader";
import { validateWallet } from "./lib/validateWallet";
import { resolveSolDomain } from "./lib/resolveSolDomain";

export default function Home() {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleCheck = async () => {
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      // Handle .sol domains
      if (input.endsWith(".sol")) {
        const resolved = await resolveSolDomain(input);

        if (!resolved) {
          setError("Invalid or unregistered .sol domain");
        } else {
          setResult(`Resolved Address: ${resolved}`);
        }

      } else {
        // Handle normal wallet addresses
        if (validateWallet(input)) {
          setResult("Valid address");
        } else {
          setError("Invalid Solana wallet address");
        }
      }
    } catch (e) {
      setError("Something went wrong while checking.");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center p-4">
      <div className="w-full max-w-lg space-y-6">

        <h1 className="text-3xl font-bold text-center">
          Solana Wallet Checker
        </h1>

        <InputField
          value={input}
          setValue={setInput}
          placeholder="Enter wallet or domain (e.g. shaq.sol)"
        />

        <button
          onClick={handleCheck}
          className="w-full py-3 rounded-xl bg-purple-600 hover:bg-purple-700 transition"
        >
          Check
        </button>

        {loading && (
          <div className="flex justify-center">
            <Loader />
          </div>
        )}

        {error && (
          <WalletCard
            title="Error"
            value={error}
            type="error"
          />
        )}

        {result && (
          <WalletCard
            title="Result"
            value={result}
            type="success"
          />
        )}
      </div>
    </div>
  );
}
