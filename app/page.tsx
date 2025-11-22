import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Vote, Shield, Zap, Users } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 dark:from-slate-950 dark:via-blue-950 dark:to-slate-900">
      <div className="container mx-auto px-4 py-16">
        <div className="flex flex-col items-center justify-center text-center space-y-8 min-h-[80vh]">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-blue-100 dark:bg-blue-900 mb-4">
            <Vote className="w-10 h-10 text-blue-600 dark:text-blue-400" />
          </div>

          <div className="space-y-4 max-w-3xl">
            <h1 className="text-6xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              VoteChain
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
              A next-gen governance system — simulated for demo purposes.
            </p>
          </div>

          <div className="flex gap-4 mt-8">
            <Link href="/demo">
              <Button size="lg" className="text-lg px-8 py-6 h-auto">
                Enter Demo
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 max-w-4xl w-full">
            <Card className="p-6 bg-white/50 dark:bg-slate-800/50 backdrop-blur border-slate-200 dark:border-slate-700">
              <div className="flex flex-col items-center text-center space-y-3">
                <div className="w-12 h-12 rounded-lg bg-blue-100 dark:bg-blue-900 flex items-center justify-center">
                  <Shield className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="font-semibold text-slate-900 dark:text-slate-100">
                  Secure Voting
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Tamper-proof governance with simulated blockchain technology
                </p>
              </div>
            </Card>

            <Card className="p-6 bg-white/50 dark:bg-slate-800/50 backdrop-blur border-slate-200 dark:border-slate-700">
              <div className="flex flex-col items-center text-center space-y-3">
                <div className="w-12 h-12 rounded-lg bg-emerald-100 dark:bg-emerald-900 flex items-center justify-center">
                  <Zap className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                </div>
                <h3 className="font-semibold text-slate-900 dark:text-slate-100">
                  Instant Results
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Real-time vote counting and transparent result tracking
                </p>
              </div>
            </Card>

            <Card className="p-6 bg-white/50 dark:bg-slate-800/50 backdrop-blur border-slate-200 dark:border-slate-700">
              <div className="flex flex-col items-center text-center space-y-3">
                <div className="w-12 h-12 rounded-lg bg-violet-100 dark:bg-violet-900 flex items-center justify-center">
                  <Users className="w-6 h-6 text-violet-600 dark:text-violet-400" />
                </div>
                <h3 className="font-semibold text-slate-900 dark:text-slate-100">
                  Community Driven
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Every voice matters in shaping the future together
                </p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
