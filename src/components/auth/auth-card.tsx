import Link from 'next/link';

type AuthCardProps = {
  eyebrow?: string;
  title: string;
  description: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
};

export function AuthCard({ eyebrow = 'خوش آمدید', title, description, children, footer }: AuthCardProps) {
  return (
    <div className="w-full max-w-[430px]">
      <p className="mb-4 text-xs font-medium tracking-[0.16em] text-coral">{eyebrow}</p>
      <h1 className="mb-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">{title}</h1>
      <p className="mb-8 text-sm leading-7 text-muted">{description}</p>
      {children}
      {footer && <div className="mt-7 border-t border-line pt-5 text-center text-xs text-muted">{footer}</div>}
    </div>
  );
}

export function AuthLink({ href, children }: { href: string; children: React.ReactNode }) {
  return <Link href={href} className="font-semibold text-coral underline-offset-4 hover:underline">{children}</Link>;
}
