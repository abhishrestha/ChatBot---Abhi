'use client';

import ChatWidget from '@/app/components/ChatWidget';

export default function Home() {
  return (
    <div className="w-full h-screen bg-slate-950 flex">
      {/* Left Side - Integration Code */}
      <div className="w-1/2 p-8 overflow-y-auto border-r border-gray-700">
        <h2 className="text-2xl font-bold text-cyan-400 mb-4">Integration Guide</h2>
        <p className="text-gray-300 mb-4">Add this React component to your project:</p>

        <div className="bg-gray-900 p-4 rounded-lg border border-gray-700 overflow-x-auto">
          <pre className="text-sm text-gray-100 font-mono">
            {`import ChatWidget from '@/components/ChatWidget';

export default function App() {
  return (
    <ChatWidget
      position="bottom-right"
      title="Abhi"
      botName="Abhi"
      theme={{
        primaryColor: '#06b6d4',
        backgroundColor: '#0f172a',
      }}
    />
  );
}`}
          </pre>
        </div>



      </div>

      {/* Right Side - Centered Content */}
      <div className="w-1/2 flex flex-col items-center justify-center p-8">
        <div className="text-center max-w-md">
          <h1 className="text-5xl font-bold text-cyan-400 mb-4">
            Abhi
          </h1>
          <p className="text-xl text-gray-300 mb-6">
            An intelligent chatbot that engages customers, answers queries, and collects information seamlessly.
          </p>
          <p className="text-gray-400 text-sm">
            ✨ Built with React & TypeScript • 🎨 Beautiful Dark Theme • ⚡ Easy to Integrate
          </p>

          <div className="mt-8 p-6 bg-gray-900 rounded-lg border border-cyan-400 border-opacity-30">
            <p className="text-gray-300">
              👉 Try the chatbot by clicking the button in the bottom right corner!
            </p>
          </div>
        </div>
      </div>

      {/* Chatbot Widget */}
      <ChatWidget
        position="bottom-right"
        title="Abhi"
        botName="Abhi"
        theme={{
          primaryColor: '#06b6d4',
          backgroundColor: '#0f172a',
        }}
      />
    </div>
  );
}
