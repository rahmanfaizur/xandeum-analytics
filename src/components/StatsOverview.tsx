'use client';

import React from 'react';
import { PNode } from '@/lib/xandeum';
import { motion } from 'framer-motion';
import { Globe, Activity, BarChart3 } from 'lucide-react';

interface StatsOverviewProps {
    nodes: PNode[];
}

export function StatsOverview({ nodes }: StatsOverviewProps) {
    const totalNodes = nodes.length;
    const activeNodes = nodes.filter(n => n.gossip).length;

    // Calculate version distribution
    const versionCounts: Record<string, number> = {};
    nodes.forEach(node => {
        const version = node.version || 'Unknown';
        versionCounts[version] = (versionCounts[version] || 0) + 1;
    });

    const sortedVersions = Object.entries(versionCounts)
        .sort(([, a], [, b]) => b - a)
        .slice(0, 5); // Top 5 versions

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <motion.div
                whileHover={{ y: -5 }}
                className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm relative overflow-hidden group"
            >
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                    <Globe className="w-24 h-24" />
                </div>
                <div className="flex items-center gap-4 mb-2">
                    <div className="p-3 bg-blue-500/20 rounded-xl text-blue-400">
                        <Globe className="w-6 h-6" />
                    </div>
                    <h3 className="text-sm text-gray-400 font-medium uppercase tracking-wider">Total Nodes</h3>
                </div>
                <div className="mt-4">
                    <p className="text-4xl font-bold text-white tracking-tight">{totalNodes}</p>
                    <p className="text-sm text-gray-500 mt-1">Global Network</p>
                </div>
            </motion.div>

            <motion.div
                whileHover={{ y: -5 }}
                className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm relative overflow-hidden group"
            >
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                    <Activity className="w-24 h-24" />
                </div>
                <div className="flex items-center gap-4 mb-2">
                    <div className="p-3 bg-emerald-500/20 rounded-xl text-emerald-400">
                        <Activity className="w-6 h-6" />
                    </div>
                    <h3 className="text-sm text-gray-400 font-medium uppercase tracking-wider">Active Nodes</h3>
                </div>
                <div className="mt-4">
                    <p className="text-4xl font-bold text-white tracking-tight">{activeNodes}</p>
                    <p className="text-sm text-gray-500 mt-1">Gossip Active</p>
                </div>
            </motion.div>

            <motion.div
                whileHover={{ y: -5 }}
                className="col-span-1 md:col-span-2 lg:col-span-2 bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm"
            >
                <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-purple-500/20 rounded-lg text-purple-400">
                        <BarChart3 className="w-5 h-5" />
                    </div>
                    <h3 className="text-sm text-gray-400 font-medium uppercase tracking-wider">Software Versions</h3>
                </div>
                <div className="space-y-4">
                    {sortedVersions.map(([version, count], index) => (
                        <div key={version} className="group">
                            <div className="flex justify-between mb-2 text-sm">
                                <span className="text-gray-300 font-medium font-mono">v{version}</span>
                                <span className="text-gray-500">{count} nodes</span>
                            </div>
                            <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: `${(count / totalNodes) * 100}%` }}
                                    transition={{ duration: 1, delay: index * 0.1 }}
                                    className="h-full bg-gradient-to-r from-primary to-emerald-400 rounded-full"
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </motion.div>
        </div>
    );
}
