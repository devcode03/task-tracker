export default function Loader({ isLoading }: { isLoading: boolean }) {
  if (!isLoading) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-(--bg)/80 backdrop-blur-sm">
      <div
        role="status"
        aria-label="Loading"
        className="w-10 h-10 rounded-full border-2 border-(--br) border-t-(--ac) animate-spin"
      />
    </div>
  );
}
