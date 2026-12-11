interface Contact {
  icon: 'github' | 'wantedly';
  name: string;
  description: string;
  href?: string;
}

export const links: Contact[] = [
  { icon: 'github', name: 'GitHub', description: 'ソースコードと制作物', href: 'https://github.com/tomoka-yd' },
  { icon: 'wantedly', name: 'Wantedly', description: 'プロフィールと経歴', href: 'https://www.wantedly.com/id/ttomoka_cyan' },
];
