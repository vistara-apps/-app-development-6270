    "use client";

    import { useMiniKit, useAddFrame, useOpenUrl } from "@coinbase/onchainkit/minikit";
    import { ConnectWallet, Wallet, WalletDropdown, WalletDropdownDisconnect } from "@coinbase/onchainkit/wallet";
    import { Name, Identity, Address, Avatar, EthBalance } from "@coinbase/onchainkit/identity";

    export default function Home() {
      const { isConnected } = useMiniKit();

      return (
        <div className="flex flex-col items-center justify-center h-screen">
          <h1 className="text-4xl font-bold mb-4">Welcome to ContentVault</h1>
          <p className="text-lg mb-8">
            Securely access and pay for digital content using your wallet.
          </p>
          {isConnected ? (
            <div className="flex items-center space-x-4">
              <Wallet />
              <WalletDropdown />
              <WalletDropdownDisconnect />
            </div>
          ) : (
            <ConnectWallet />
          )}
        </div>
      );
    }