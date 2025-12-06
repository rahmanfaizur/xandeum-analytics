'use client';

import { useState, useMemo } from 'react';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'framer-motion';
import { Copy, Check, Search, Filter, Download } from 'lucide-react';
import { Tooltip } from './ui/Tooltip';

interface Node {
    pubkey: string;
    gossip?: string | null;
    rpc?: string | null;
    tpu?: string | null;
    version?: string | null;
    shredVersion?: number | null;
    balance?: number | null;
}

interface NodeListProps {
    initialNodes: Node[];
}

export default function NodeList({ initialNodes }: NodeListProps) {
    const [searchTerm, setSearchTerm] = useState('');
    const [versionFilter, setVersionFilter] = useState('all');
    const [copiedField, setCopiedField] = useState<string | null>(null);

    // Extract unique versions for filter
    const versions = useMemo(() => {
        const v = new Set(initialNodes.map(n => n.version).filter(Boolean) as string[]);
        return Array.from(v).sort();
    }, [initialNodes]);

    const filteredNodes = useMemo(() => {
        return initialNodes.filter(node => {
            const matchesSearch =
                node.pubkey.toLowerCase().includes(searchTerm.toLowerCase()) ||
                (node.gossip && node.gossip.includes(searchTerm)) ||
                (node.rpc && node.rpc.includes(searchTerm));

            const matchesVersion = versionFilter === 'all' || node.version === versionFilter;

            return matchesSearch && matchesVersion;
        });
    }, [initialNodes, searchTerm, versionFilter]);

    const copyToClipboard = (text: string, fieldId: string) => {
        navigator.clipboard.writeText(text);
        setCopiedField(fieldId);
        toast.success('Copied to clipboard!');
        setTimeout(() => setCopiedField(null), 2000);
    };

    const downloadCSV = () => {
        const headers = ['Public Key', 'Gossip Address', 'RPC Address', 'Version', 'Status'];
        const csvContent = [
            headers.join(','),
            ...filteredNodes.map(node => [
                node.pubkey,
                node.gossip || '',
                node.rpc || '',
                node.version || '',
                node.gossip ? 'Active' : 'Inactive'
            ].join(','))
        ].join('\n');

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        if (link.download !== undefined) {
            const url = URL.createObjectURL(blob);
            link.setAttribute('href', url);
            link.setAttribute('download', `xandeum_pnodes_${new Date().toISOString().split('T')[0]}.csv`);
            link.style.visibility = 'hidden';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            toast.success('CSV Export started!');
        }
    };

    return (
        <div>
            <div className="flex flex-wrap gap-4 mb-8">
                <div className="flex-1 min-w-[300px] relative group">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-primary transition-colors" />
                    <input
                        type="text"
                        placeholder="Search by Pubkey, IP, or RPC..."
                        className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-gray-500 outline-none focus:border-primary/50 focus:bg-white/10 transition-all duration-300"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                <div className="relative min-w-[200px]">
                    <Filter className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                    <select
                        className="w-full pl-12 pr-10 py-4 bg-white/5 border border-white/10 rounded-xl text-white appearance-none outline-none focus:border-primary/50 focus:bg-white/10 transition-all duration-300 cursor-pointer"
                        value={versionFilter}
                        onChange={(e) => setVersionFilter(e.target.value)}
                    >
                        <option value="all" className="bg-gray-900">All Versions</option>
                        {versions.map(v => (
                            <option key={v} value={v} className="bg-gray-900">v{v}</option>
                        ))}
                    </select>
                </div>

                <button
                    onClick={downloadCSV}
                    className="px-6 py-4 bg-primary/10 border border-primary/20 rounded-xl text-primary font-semibold cursor-pointer hover:bg-primary hover:text-black hover:border-primary transition-all duration-300 flex items-center gap-2 group"
                >
                    <Download className="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
                    <span>Export CSV</span>
                </button>
            </div>

            <motion.div
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                variants={{
                    hidden: { opacity: 0 },
                    show: {
                        opacity: 1,
                        transition: {
                            staggerChildren: 0.1
                        }
                    }
                }}
                initial="hidden"
                animate="show"
            >
                <AnimatePresence mode="popLayout">
                    {filteredNodes.map((node) => (
                        <motion.article
                            layout
                            variants={{
                                hidden: { opacity: 0, scale: 0.8, y: 20 },
                                show: { opacity: 1, scale: 1, y: 0 }
                            }}
                            initial="hidden"
                            animate="show"
                            exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                            transition={{ type: "spring", stiffness: 300, damping: 25 }}
                            key={node.pubkey}
                            className="group relative bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 rounded-2xl p-6 hover:border-primary/50 hover:shadow-[0_0_30px_-5px_rgba(0,255,189,0.3)] transition-all duration-500 backdrop-blur-md overflow-hidden"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                            <div className="relative z-10">
                                <div className="flex justify-between items-center mb-6">
                                    <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium border ${node.gossip
                                        ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20 shadow-[0_0_10px_-3px_rgba(52,211,153,0.3)]'
                                        : 'bg-rose-500/10 text-rose-400 border-rose-500/20'
                                        }`}>
                                        <span className={`w-1.5 h-1.5 rounded-full ${node.gossip ? 'bg-emerald-400 animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.8)]' : 'bg-rose-400'}`}></span>
                                        {node.gossip ? 'Active' : 'Inactive'}
                                    </div>
                                    <div className="flex items-center gap-2">
                                        {node.version && (
                                            <span className="text-xs font-mono text-gray-400 bg-black/20 px-2 py-1 rounded border border-white/5 shadow-inner">
                                                v{node.version}
                                            </span>
                                        )}
                                        {node.shredVersion !== null && (
                                            <span className="text-xs font-mono text-gray-400 bg-black/20 px-2 py-1 rounded border border-white/5 shadow-inner">
                                                Shred {node.shredVersion}
                                            </span>
                                        )}
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <div>
                                        <div className="text-xs text-gray-500 uppercase tracking-wider mb-1.5 font-medium flex items-center gap-2">
                                            Public Key
                                            <div className="h-px flex-1 bg-white/5"></div>
                                        </div>
                                        <Tooltip content={node.pubkey}>
                                            <button
                                                className="w-full text-left group/copy"
                                                onClick={() => copyToClipboard(node.pubkey, `${node.pubkey}-pubkey`)}
                                            >
                                                <div className="font-mono text-sm text-gray-200 truncate p-2.5 -ml-2.5 rounded-lg group-hover/copy:bg-white/10 group-hover/copy:text-primary transition-all duration-300 flex items-center justify-between border border-transparent group-hover/copy:border-white/5">
                                                    <span className="opacity-90 group-hover/copy:opacity-100 truncate">{node.pubkey}</span>
                                                    {copiedField === `${node.pubkey}-pubkey` ? (
                                                        <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                                                    ) : (
                                                        <Copy className="w-4 h-4 opacity-0 group-hover/copy:opacity-100 transition-all duration-300 transform group-hover/copy:scale-110 flex-shrink-0" />
                                                    )}
                                                </div>
                                            </button>
                                        </Tooltip>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <div className="text-xs text-gray-500 uppercase tracking-wider mb-1.5 font-medium">Gossip IP</div>
                                            {node.gossip ? (
                                                <Tooltip content={node.gossip}>
                                                    <button
                                                        className="w-full text-left group/copy"
                                                        onClick={() => copyToClipboard(node.gossip!, `${node.pubkey}-gossip`)}
                                                    >
                                                        <div className="font-mono text-sm text-gray-300 truncate p-1.5 -ml-1.5 rounded-lg group-hover/copy:bg-white/10 group-hover/copy:text-primary transition-all duration-300 flex items-center justify-between border border-transparent group-hover/copy:border-white/5">
                                                            <span className="truncate">{node.gossip}</span>
                                                        </div>
                                                    </button>
                                                </Tooltip>
                                            ) : (
                                                <span className="text-sm font-mono text-gray-600">-</span>
                                            )}
                                        </div>
                                        <div>
                                            <div className="text-xs text-gray-500 uppercase tracking-wider mb-1.5 font-medium">RPC Address</div>
                                            {node.rpc ? (
                                                <Tooltip content={node.rpc}>
                                                    <button
                                                        className="w-full text-left group/copy"
                                                        onClick={() => copyToClipboard(node.rpc!, `${node.pubkey}-rpc`)}
                                                    >
                                                        <div className="font-mono text-sm text-gray-300 truncate p-1.5 -ml-1.5 rounded-lg group-hover/copy:bg-white/10 group-hover/copy:text-primary transition-all duration-300 flex items-center justify-between border border-transparent group-hover/copy:border-white/5">
                                                            <span className="truncate">{node.rpc}</span>
                                                        </div>
                                                    </button>
                                                </Tooltip>
                                            ) : (
                                                <span className="text-sm font-mono text-gray-600">-</span>
                                            )}
                                        </div>
                                        <div>
                                            <div className="text-xs text-gray-500 uppercase tracking-wider mb-1.5 font-medium">TPU Address</div>
                                            {node.tpu ? (
                                                <Tooltip content={node.tpu}>
                                                    <button
                                                        className="w-full text-left group/copy"
                                                        onClick={() => copyToClipboard(node.tpu!, `${node.pubkey}-tpu`)}
                                                    >
                                                        <div className="font-mono text-sm text-gray-300 truncate p-1.5 -ml-1.5 rounded-lg group-hover/copy:bg-white/10 group-hover/copy:text-primary transition-all duration-300 flex items-center justify-between border border-transparent group-hover/copy:border-white/5">
                                                            <span className="truncate">{node.tpu}</span>
                                                        </div>
                                                    </button>
                                                </Tooltip>
                                            ) : (
                                                <span className="text-sm font-mono text-gray-600">-</span>
                                            )}
                                        </div>
                                        <div>
                                            <div className="text-xs text-gray-500 uppercase tracking-wider mb-1.5 font-medium">SOL Balance</div>
                                            <Tooltip content="Click to copy balance">
                                                <button
                                                    className="w-full text-left group/copy"
                                                    onClick={() => copyToClipboard(node.balance?.toString() || '0', `${node.pubkey}-balance`)}
                                                >
                                                    <div className="font-mono text-sm text-emerald-400 font-medium truncate p-1.5 -ml-1.5 rounded-lg group-hover/copy:bg-white/10 group-hover/copy:text-emerald-300 transition-all duration-300 flex items-center justify-between border border-transparent group-hover/copy:border-white/5">
                                                        <span>{node.balance !== null && node.balance !== undefined ? `◎ ${node.balance.toFixed(2)}` : '-'}</span>
                                                    </div>
                                                </button>
                                            </Tooltip>
                                        </div>
                                        <div>
                                            <div className="text-xs text-gray-500 uppercase tracking-wider mb-1.5 font-medium">Shred Version</div>
                                            <Tooltip content="Click to copy shred version">
                                                <button
                                                    className="w-full text-left group/copy"
                                                    onClick={() => copyToClipboard(node.shredVersion?.toString() || '', `${node.pubkey}-shred`)}
                                                >
                                                    <div className="font-mono text-sm text-gray-300 truncate p-1.5 -ml-1.5 rounded-lg group-hover/copy:bg-white/10 group-hover/copy:text-primary transition-all duration-300 flex items-center justify-between border border-transparent group-hover/copy:border-white/5">
                                                        <span>{node.shredVersion !== null && node.shredVersion !== undefined ? node.shredVersion : '-'}</span>
                                                    </div>
                                                </button>
                                            </Tooltip>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.article>
                    ))}
                </AnimatePresence>
            </motion.div>

            {filteredNodes.length === 0 && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center py-24"
                >
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/5 mb-4">
                        <Search className="w-8 h-8 text-gray-500" />
                    </div>
                    <h3 className="text-xl font-medium text-white mb-2">No nodes found</h3>
                    <p className="text-gray-400">Try adjusting your search or filters</p>
                </motion.div>
            )}
        </div>
    );
}
