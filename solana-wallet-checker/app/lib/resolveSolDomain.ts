import { Connection, PublicKey } from "@solana/web3.js";
import { getDomainKey, NameRegistryState } from "@bonfida/spl-name-service";

const RPC = "https://api.mainnet-beta.solana.com";

export async function resolveSolDomain(domain: string) {
  const connection = new Connection(RPC);

  if (!domain.endsWith(".sol")) return null;

  const domainKey = await getDomainKey(domain.replace(".sol", ""));
  const { registry } = await NameRegistryState.retrieve(
    connection,
    domainKey.pubkey
  );

  return registry.owner?.toBase58() || null;
}
