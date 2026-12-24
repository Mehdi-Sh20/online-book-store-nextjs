
export default function NotFound() {
  
  return (
    
    <main className="flex items-center justify-center h-screen bg-white">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          Popular Book Not Found
        </h1>
        <p className="text-gray-600 mb-6">
          Sorry, we couldn’t find the book you’re looking for. It might have been removed or never existed.
        </p>
        <a href="/popularBooks"
          className="inline-block px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
        >
          Back to Popular Books
        </a>
      </div>
    </main>
  );
}
