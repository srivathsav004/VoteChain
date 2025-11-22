'use client';

import { useState } from 'react';
import { useAppStore } from '@/lib/store';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { CheckCircle, XCircle, Loader2, FileText } from 'lucide-react';
import { toast } from 'sonner';

const generateTxHash = () => {
  const chars = '0123456789abcdef';
  let hash = '0x';
  for (let i = 0; i < 64; i++) {
    hash += chars[Math.floor(Math.random() * chars.length)];
  }
  return hash;
};

export function ProposalCard() {
  const [isVoting, setIsVoting] = useState(false);
  const { wallet, voteState, submitVote } = useAppStore();

  const handleVote = async (vote: 'yes' | 'no') => {
    setIsVoting(true);

    await new Promise((resolve) => setTimeout(resolve, 1200));

    submitVote(vote);
    setIsVoting(false);

    const txHash = generateTxHash();
    toast.success('Vote Submitted Successfully!', {
      description: (
        <div className="mt-2 space-y-1">
          <p className="font-semibold">Your vote has been recorded</p>
          <p className="text-xs font-mono break-all">
            Transaction Hash: {txHash}
          </p>
        </div>
      ),
      duration: 5000,
    });
  };

  if (!wallet.connected) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="w-5 h-5" />
            Active Proposal
          </CardTitle>
          <CardDescription>Connect your wallet to participate</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-muted-foreground">
            Please connect your wallet to view and vote on proposals
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FileText className="w-5 h-5" />
          Bill #001
        </CardTitle>
        <CardDescription>Active Proposal</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <h3 className="font-semibold text-lg mb-2">
            Reduce tax on renewable energy initiatives
          </h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            This proposal aims to reduce taxation on renewable energy projects
            by 15% to encourage sustainable development and green energy
            adoption. The measure would support solar, wind, and hydroelectric
            initiatives across all regions.
          </p>
        </div>

        <Separator />

        {voteState.hasVoted ? (
          <div className="flex items-center justify-center gap-2 py-4 text-lg font-semibold">
            {voteState.vote === 'yes' ? (
              <>
                <CheckCircle className="w-6 h-6 text-emerald-500" />
                <span>You voted: YES</span>
              </>
            ) : (
              <>
                <XCircle className="w-6 h-6 text-rose-500" />
                <span>You voted: NO</span>
              </>
            )}
          </div>
        ) : (
          <div className="flex gap-3">
            <Button
              className="flex-1"
              size="lg"
              onClick={() => handleVote('yes')}
              disabled={isVoting}
            >
              {isVoting ? (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <CheckCircle className="w-4 h-4 mr-2" />
              )}
              Vote YES
            </Button>
            <Button
              className="flex-1"
              size="lg"
              variant="secondary"
              onClick={() => handleVote('no')}
              disabled={isVoting}
            >
              {isVoting ? (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <XCircle className="w-4 h-4 mr-2" />
              )}
              Vote NO
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
