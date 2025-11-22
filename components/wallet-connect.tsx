'use client';

import { useState } from 'react';
import { useAppStore } from '@/lib/store';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Wallet, LogOut } from 'lucide-react';
import { toast } from 'sonner';

export function WalletConnect() {
  const [isOpen, setIsOpen] = useState(false);
  const { wallet, connectWallet, disconnectWallet } = useAppStore();

  const handleConnect = (provider: 'MetaMask' | 'Phantom') => {
    connectWallet(provider);
    setIsOpen(false);
    toast.success('Wallet Connected', {
      description: `Successfully connected to ${provider}`,
    });
  };

  const handleDisconnect = () => {
    disconnectWallet();
    toast.info('Wallet Disconnected', {
      description: 'Your wallet has been disconnected',
    });
  };

  if (wallet.connected) {
    return (
      <div className="flex items-center gap-4">
        <div className="flex flex-col items-end gap-1">
          <Badge variant="outline" className="text-xs">
            {wallet.network}
          </Badge>
          <code className="text-sm font-mono bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded">
            {wallet.address?.slice(0, 6)}...{wallet.address?.slice(-4)}
          </code>
        </div>
        <Button variant="outline" size="icon" onClick={handleDisconnect}>
          <LogOut className="w-4 h-4" />
        </Button>
      </div>
    );
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button>
          <Wallet className="w-4 h-4 mr-2" />
          Connect Wallet
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Connect Your Wallet</DialogTitle>
          <DialogDescription>
            Choose a wallet provider to connect to VoteChain
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-3 mt-4">
          <Button
            variant="outline"
            className="justify-start h-auto py-4"
            onClick={() => handleConnect('MetaMask')}
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-orange-100 dark:bg-orange-900 flex items-center justify-center">
                <Wallet className="w-5 h-5 text-orange-600 dark:text-orange-400" />
              </div>
              <div className="text-left">
                <div className="font-semibold">MetaMask</div>
                <div className="text-xs text-muted-foreground">
                  Connect with MetaMask
                </div>
              </div>
            </div>
          </Button>
          <Button
            variant="outline"
            className="justify-start h-auto py-4"
            onClick={() => handleConnect('Phantom')}
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-violet-100 dark:bg-violet-900 flex items-center justify-center">
                <Wallet className="w-5 h-5 text-violet-600 dark:text-violet-400" />
              </div>
              <div className="text-left">
                <div className="font-semibold">Phantom</div>
                <div className="text-xs text-muted-foreground">
                  Connect with Phantom
                </div>
              </div>
            </div>
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
