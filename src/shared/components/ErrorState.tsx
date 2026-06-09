interface ErrorStateProps {
  error: string;
}

export const ErrorState = ({
  error
}: ErrorStateProps) => {
  return (
    <main style={{ padding: 32 }}>
      <h1>
        Something went wrong
      </h1>

      <p>{error}</p>

      <button
        onClick={() =>
          window.location.reload()
        }
      >
        Reload page
      </button>
    </main>
  );
};