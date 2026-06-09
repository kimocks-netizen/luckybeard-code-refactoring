interface LoadingStateProps {
  message?: string;
}

export const LoadingState = ({
  message = 'Loading...'
}: LoadingStateProps) => {
  return (
    <main style={{ padding: 32 }}>
      <p>{message}</p>
    </main>
  );
};