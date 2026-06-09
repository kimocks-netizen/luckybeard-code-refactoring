interface EmptyStateProps {
  message?: string;
}

export const EmptyState = ({
  message = 'No data found'
}: EmptyStateProps) => {
  return (
    <main style={{ padding: 32 }}>
      <p>{message}</p>
    </main>
  );
};