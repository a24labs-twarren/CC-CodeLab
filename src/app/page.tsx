export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-8">
      <div className="max-w-2xl w-full bg-white rounded-2xl shadow-xl p-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Welcome to CC CodeLab
        </h1>
        <p className="text-lg text-gray-600 mb-6">
          Your Next.js project is ready to go with TypeScript and Tailwind CSS!
        </p>
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <span className="text-green-600 font-semibold">✓</span>
            <span className="text-gray-700">Next.js 15 with App Router</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-green-600 font-semibold">✓</span>
            <span className="text-gray-700">TypeScript configured</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-green-600 font-semibold">✓</span>
            <span className="text-gray-700">Tailwind CSS ready</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-green-600 font-semibold">✓</span>
            <span className="text-gray-700">ESLint configured</span>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-gray-200">
          <p className="text-sm text-gray-500">
            Edit <code className="bg-gray-100 px-2 py-1 rounded text-sm">src/app/page.tsx</code> to get started
          </p>
        </div>
      </div>
    </div>
  );
}
