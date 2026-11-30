import type { SidebarsConfig } from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  docs: [
    'intro',
    {
      type: 'category',
      label: 'Ternary primer',
      items: ['primer/numbers', 'primer/heptavintimal', 'primer/logic', 'primer/radix-economy'],
    },
    {
      type: 'category',
      label: 'Reference',
      items: [
        'reference/machine',
        'reference/isa',
        'reference/host-calls',
        'reference/ter-format',
        'reference/terry',
        'reference/truman',
      ],
    },
    {
      type: 'category',
      label: 'Tutorials',
      items: [
        'tutorials/first-program',
        'tutorials/loops-and-branches',
        'tutorials/subroutines-and-stack',
        'tutorials/truman-program',
      ],
    },
    {
      type: 'category',
      label: 'Project',
      items: ['project/prior-art', 'project/thesis-errata', 'project/hardware'],
    },
  ],
};

export default sidebars;
