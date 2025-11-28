import { PublicKey } from "@solana/web3.js";

export function validateWallet(address: string): boolean {
  try {
    new PublicKey(address);
    return true;
  } catch (e) {
    return false;
  }
}
