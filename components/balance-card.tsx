'use client';

import { useState, useEffect } from 'react';
import { useAppStore } from '@/lib/store';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Coins } from 'lucide-react';

export function BalanceCard() {
  const [isLoading, setIsLoading] = useState(true);
  const { balance, wallet } = useAppStore();

  useEffect(() => {
    if (wallet.connected) {
      setIsLoading(true);
      const timer = setTimeout(() => {
        setIsLoading(false);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [wallet.connected]);

  if (!wallet.connected) {
    return null;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <Coins className="w-5 h-5 text-amber-500" />
          Your VOTE Balance
        </CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <Skeleton className="h-12 w-32" />
        ) : (
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-bold">{balance}</span>
            <span className="text-xl text-muted-foreground">VOTE</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
