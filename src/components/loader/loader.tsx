export default function Loader() {
  return (
    <div className="flex justify-center items-center h-full shadow rounded-lg pb-8 p-6 xl:p-8 mt-3 bg-gray-50">
      <div className="flex flex-row gap-2">
        <div className="w-4 h-4 rounded-full bg-sky-500 animate-bounce"></div>
        <div className="w-4 h-4 rounded-full bg-sky-500 animate-bounce [animation-delay:-.3s]"></div>
        <div className="w-4 h-4 rounded-full bg-sky-500 animate-bounce [animation-delay:-.5s]"></div>
      </div>
    </div>
  );
}
