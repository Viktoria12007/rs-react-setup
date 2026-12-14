import { useState } from 'react';

export default function CrashTestButton() {
  const [shouldCrash, setShouldCrash] = useState(false);

  if (shouldCrash) {
    throw new Error('Test error from CrashTestButton');
  }

  return (
    <button
      className="hover:cursor-pointer disabled:cursor-not-allowed self-start rounded-lg border border-red-400/60 px-4 py-2 text-red-300 hover:bg-red-400/10"
      onClick={() => setShouldCrash(true)}
    >
      Trigger test error
    </button>
  );
}
