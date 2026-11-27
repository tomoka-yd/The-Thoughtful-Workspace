interface Contact {
  icon: 'github' | 'about' | 'mail';
  name: string;
  description: string;
  href?: string;
}

export const links: Contact[] = [
  { icon: 'github', name: 'GitHub', description: 'ソースコードと制作物' },
  { icon: 'about', name: 'Wantedly', description: 'プロフィールと経歴' },
  { icon: 'mail', name: 'Email', description: 'メールで連絡' },
];
