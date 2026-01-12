import { Metadata } from 'next';
import siteConfig from '@/lib/config';

export const metadata: Metadata = {
  title: siteConfig.meta.pages.contact.title,
  description: siteConfig.meta.pages.contact.description,
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

