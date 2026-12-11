type StatusMessageProps = {
  message: string;
};

export default function StatusMessage({
  message,
}: StatusMessageProps) {
  return (
    <div role="status">
      <p>{message}</p>
    </div>
  );
}