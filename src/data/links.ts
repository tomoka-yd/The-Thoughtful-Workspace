interface Contact {
  icon: 'github' | 'about' | 'mail';
  name: string;
  description: string;
  href?: string;
}

export const links: Contact[] = [
  { icon: 'github', name: 'GitHub', description: 'ソースコードと制作物', href: 'https://github.com/tomoka-yd' },
  { icon: 'about', name: 'Wantedly', description: 'プロフィールと経歴', href: 'https://www.wantedly.com/id/ttomoka_cyan' },
];
