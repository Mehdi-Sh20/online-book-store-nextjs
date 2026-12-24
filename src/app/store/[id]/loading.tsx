
export default function loading() {

  return (
    <div className="flex items-center justify-center h-screen bg-gray-700">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-blue-500 border-solid mx-auto mb-4"></div>
        <p className="text-lg font-medium text-white">
          Loading product details...
        </p>
      </div>
    </div>
  );
}
