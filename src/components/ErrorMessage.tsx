interface IErrorMessageProps {
  message: string;
  action: () => Promise<void>;
}

export default function ErrorMessage({ message, action }: IErrorMessageProps) {
  return (
    <div role="alert" className="flex flex-wrap items-center gap-4">
      <p>{message}</p>
      <button
        type="button"
        onClick={() => action()}
        className="cursor-pointer rounded-lg bg-indigo-600 px-3 py-2 text-sm font-medium text-white hover:bg-indigo-700"
      >
        Try again
      </button>
    </div>
  );
}
