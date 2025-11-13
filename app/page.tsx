"use client";
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { counterAbi } from '@/src/contract/abi';
import { useReadContract, useWriteContract } from 'wagmi'

export default function Home() {

  const { data: hash, isPending, isSuccess, writeContract } = useWriteContract();

  const increment = async () => {
    writeContract({
      address: counterAbi.address as any,
      abi: counterAbi.abi,
      functionName: 'increment',
    })
  }

  const decrement = () => {
    writeContract({
      address: counterAbi.address as any,
      abi: counterAbi.abi,
      functionName: 'decrement',
    })
  }

  const reset = () => {
    writeContract({
      address: counterAbi.address as any,
      abi: counterAbi.abi,
      functionName: 'reset',
    })
  }

  const { data: countData } = useReadContract({
      address: counterAbi.address as any,
      abi: counterAbi.abi,
      functionName: 'getCount',
  })
  
  return (
    <div className="bg-zinc-50 h-screen font-sans dark:bg-black">
        <nav className="max-w-7xl mx-auto mt-5 border border-zinc-200 rounded-lg p-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">Counter App</h1>
          <ConnectButton />
        </nav>

        <div className="max-w-7xl mx-auto mt-[10em]">
          <h1 className="text-[10rem] text-center font-bold">{countData?.toString()}</h1>
          <div className="flex justify-center gap-5">
            <button onClick={increment} className="bg-blue-500 text-white px-6 py-4 rounded-md cursor-pointer" disabled={isPending}>
              {isPending ? 'Sending Request...' : 'Increment'}
            </button>
            <button onClick={decrement} className="bg-red-500 text-white px-6 py-4 rounded-md cursor-pointer" disabled={isPending}>
              {isPending ? 'Sending Request...' : 'Decrement'}
            </button>
            <button onClick={reset} className="bg-green-500 text-white px-6 py-4 rounded-md cursor-pointer" disabled={isPending}>
              {isPending ? 'Sending Request...' : 'Reset'}
            </button>
          </div>
        </div>
    </div>
  );
}
