'use client';

import Link from 'next/link';
import { WalletConnect } from '@/components/wallet-connect';
import { BalanceCard } from '@/components/balance-card';
import { ProposalCard } from '@/components/proposal-card';
import { VoteResults } from '@/components/vote-results';
import { ThemeToggle } from '@/components/theme-toggle';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Vote } from 'lucide-react';
import { Toaster } from 'sonner';

export default function DemoPage() {
  return (
    <>
      <Toaster position="top-right" richColors />
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 dark:from-slate-950 dark:via-blue-950 dark:to-slate-900">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-4">
              <Link href="/">
                <Button variant="ghost" size="icon">
                  <ArrowLeft className="w-5 h-5" />
                </Button>
              </Link>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center">
                  <Vote className="w-6 h-6 text-white" />
                </div>
                <h1 className="text-2xl font-bold">VoteChain</h1>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <WalletConnect />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
            <div className="lg:col-span-2 space-y-6">
              <ProposalCard />
            </div>

            <div className="space-y-6">
              <BalanceCard />
              <VoteResults />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
