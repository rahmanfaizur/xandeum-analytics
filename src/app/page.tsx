'use client';

import { useEffect, useState } from 'react';
import { fetchPNodes, type PNode } from '@/lib/xandeum';
import { StatsOverview } from '@/components/StatsOverview';
import NodeList from '@/components/NodeList';
import { motion } from 'framer-motion';
import { Activity, Server, ShieldCheck } from 'lucide-react';

export default function Home() {
  const [nodes, setNodes] = useState<PNode[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadNodes = async () => {
      try {
        const data = await fetchPNodes();
        setNodes(data);
      } catch (error) {
        console.error('Failed to fetch nodes:', error);
      } finally {
        setLoading(false);
      }
    };
    loadNodes();
  }, []);

  return (
    <main className="min-h-screen bg-background selection:bg-primary/30">
      <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]"></div>

      <div className="container mx-auto px-4 py-12 max-w-7xl relative z-10">
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center py-20 mb-16 relative"
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] -z-10"></div>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-6 backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            <span className="text-xs font-medium text-primary tracking-wide uppercase">Devnet Live</span>
          </div>

          <h1 className="text-6xl md:text-7xl font-bold mb-6 tracking-tight">
            <span className="bg-clip-text text-transparent bg-gradient-to-b from-white to-white/60">
              Xandeum
            </span>
            <span className="text-primary block mt-2">pNode Analytics</span>
          </h1>

          <p className="text-xl text-gray-400 font-light max-w-2xl mx-auto leading-relaxed">
            Real-time monitoring and analytics for the Xandeum storage layer.
            Track performance, version distribution, and network health.
          </p>
        </motion.header>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
          </div>
        ) : (
          <>
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mb-16"
            >
              <StatsOverview nodes={nodes} />
            </motion.section>

            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="p-3 bg-primary/10 rounded-xl">
                  <Server className="w-6 h-6 text-primary" />
                </div>
                <h2 className="text-3xl font-bold text-white">Network Nodes</h2>
              </div>
              <NodeList initialNodes={nodes} />
            </motion.section>
          </>
        )}
      </div>
    </main>
  );
}
