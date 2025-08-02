    import { useMiniKit, useAddFrame, useOpenUrl } from "@coinbase/onchainkit/minikit";
    import { Name, Identity, Address, Avatar, EthBalance } from "@coinbase/onchainkit/identity";

    export function DemoComponents() {
      const { addFrame, openUrl } = useMiniKit();

      return (
        <div className="space-y-4">
          <Name />
          <Identity />
          <Address />
          <Avatar />
          <EthBalance />
          <button
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
            onClick={() => addFrame("https://example.com")}
          >
            Add Frame
          </button>
          <button
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
            onClick={() => openUrl("https://example.com")}
          >
            Open URL
          </button>
        </div>
      );
    }