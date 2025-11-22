import { create } from 'zustand';

type WalletProvider = 'MetaMask' | 'Phantom' | null;
type VoteChoice = 'yes' | 'no' | null;

interface WalletState {
  connected: boolean;
  address: string | null;
  provider: WalletProvider;
  network: string | null;
}

interface VoteState {
  hasVoted: boolean;
  vote: VoteChoice;
}

interface AppState {
  wallet: WalletState;
  voteState: VoteState;
  balance: number;
  connectWallet: (provider: WalletProvider) => void;
  disconnectWallet: () => void;
  submitVote: (vote: 'yes' | 'no') => void;
}

const generateFakeAddress = (provider: WalletProvider): string => {
  const randomHex = Array.from({ length: 36 }, () =>
    Math.floor(Math.random() * 16).toString(16)
  ).join('');
  return `0xFAKE${randomHex.toUpperCase().slice(0, 36)}`;
};

export const useAppStore = create<AppState>((set) => ({
  wallet: {
    connected: false,
    address: null,
    provider: null,
    network: null,
  },
  voteState: {
    hasVoted: false,
    vote: null,
  },
  balance: 100,

  connectWallet: (provider) => {
    const address = generateFakeAddress(provider);
    const network =
      provider === 'Phantom' ? 'Solana Devnet — Simulated' : 'Ethereum Sepolia — Simulated';

    set({
      wallet: {
        connected: true,
        address,
        provider,
        network,
      },
    });
  },

  disconnectWallet: () => {
    set({
      wallet: {
        connected: false,
        address: null,
        provider: null,
        network: null,
      },
      voteState: {
        hasVoted: false,
        vote: null,
      },
    });
  },

  submitVote: (vote) => {
    set({
      voteState: {
        hasVoted: true,
        vote,
      },
    });
  },
}));
