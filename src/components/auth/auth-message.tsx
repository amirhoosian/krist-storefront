type AuthMessageProps = {
  children?: React.ReactNode;
  tone?: 'error' | 'success';
};

export function AuthMessage({ children, tone = 'error' }: AuthMessageProps) {
  if (!children) return null;
  return (
    <p role="alert" className={`rounded-md px-3 py-2 text-xs leading-5 ${tone === 'success' ? 'bg-secondary-100 text-primary-600' : 'bg-tertiary-100 text-tertiary-800'}`}>
      {children}
    </p>
  );
}
