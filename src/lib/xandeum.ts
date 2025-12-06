import { Connection, PublicKey, LAMPORTS_PER_SOL } from '@solana/web3.js';

// Use the confirmed devnet RPC endpoint
const RPC_ENDPOINT = 'https://api.devnet.xandeum.com:8899';

export interface PNode {
    pubkey: string;
    gossip: string | null;
    version: string | null;
    rpc: string | null;
    tpu: string | null;
    shredVersion: number | null;
    balance: number | null;
}

export async function fetchPNodes(): Promise<PNode[]> {
    try {
        const connection = new Connection(RPC_ENDPOINT, 'confirmed');
        const nodes = await connection.getClusterNodes();

        // Fetch balances for all nodes (batch request)
        const pubkeys = nodes.map(n => new PublicKey(n.pubkey));

        // Split into chunks of 100 to avoid hitting RPC limits
        const chunks = [];
        for (let i = 0; i < pubkeys.length; i += 100) {
            chunks.push(pubkeys.slice(i, i + 100));
        }

        const balancesMap = new Map<string, number>();

        await Promise.all(chunks.map(async (chunk) => {
            const accounts = await connection.getMultipleAccountsInfo(chunk);
            chunk.forEach((pubkey, index) => {
                if (accounts[index]) {
                    balancesMap.set(pubkey.toBase58(), accounts[index]!.lamports / LAMPORTS_PER_SOL);
                }
            });
        }));

        return nodes.map((node: any) => ({
            pubkey: node.pubkey,
            gossip: node.gossip || null,
            version: node.version || null,
            rpc: node.rpc || null,
            tpu: node.tpu || null,
            shredVersion: node.shredVersion || null,
            balance: balancesMap.get(node.pubkey) || 0,
        }));
    } catch (error) {
        console.error('Failed to fetch pNodes:', error);
        return [];
    }
}
