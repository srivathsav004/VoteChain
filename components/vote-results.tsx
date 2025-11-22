'use client';

import { useAppStore } from '@/lib/store';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { BarChart3 } from 'lucide-react';

export function VoteResults() {
  const { voteState, wallet } = useAppStore();

  if (!wallet.connected || !voteState.hasVoted) {
    return null;
  }

  const yesPercentage = 63;
  const noPercentage = 37;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <BarChart3 className="w-5 h-5" />
          Current Results
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium">YES</span>
            <span className="text-muted-foreground">{yesPercentage}%</span>
          </div>
          <Progress value={yesPercentage} className="h-3" />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium">NO</span>
            <span className="text-muted-foreground">{noPercentage}%</span>
          </div>
          <Progress value={noPercentage} className="h-3" />
        </div>

        <div className="pt-4 border-t">
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>Total Votes</span>
            <span className="font-semibold">1,247</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
