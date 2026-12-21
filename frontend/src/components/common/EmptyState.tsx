export function EmptyState({ message }: { message: string }) {
  return (
    <p role="status" className="mt-4 text-teal-100">
      {message}
    </p>
  );
}
