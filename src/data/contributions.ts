type Contribution = {
  name: string;
  stars: number;
  verifiedOn: string;
  description: string;
  links: { label: string; href: string }[];
};

const verifiedOn = '2026-12-27';

export const contributions: Contribution[] = [
  {
    name: 'IPython',
    stars: 16827,
    verifiedOn,
    description: 'Fixed filename handling for paths containing spaces and added regression tests.',
    links: [{ label: 'PR #15315', href: 'https://github.com/ipython/ipython/pull/15315' }],
  },
  {
    name: 'r-lib/cli',
    stars: 729,
    verifiedOn,
    description: 'Documentation contributions covering CLI message conditions and the C progress API.',
    links: [
      { label: 'PR #837', href: 'https://github.com/r-lib/cli/pull/837' },
      { label: 'PR #835', href: 'https://github.com/r-lib/cli/pull/835' },
    ],
  },
  {
    name: 'Xaytheon',
    stars: 55,
    verifiedOn,
    description: 'Contribution graph improvements, theme handling and authentication fixes.',
    links: [{
      label: 'Five merged pull requests',
      href: 'https://github.com/Saatvik-GT/xaytheon/pulls?q=is%3Apr+author%3Ashreyabyte',
    }],
  },
];
