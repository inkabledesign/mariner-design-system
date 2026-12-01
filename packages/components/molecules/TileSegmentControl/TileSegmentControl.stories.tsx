import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import TileSegmentControl from './index';

const options = [
  { id: 'light', label: 'Light', iconName: 'ico-light' },
  { id: 'dark', label: 'Dark', iconName: 'ico-dark' },
  { id: 'system', label: 'System', iconName: 'ico-system' },
] as const;

const meta: Meta<typeof TileSegmentControl> = {
  title: 'Molecules/TileSegmentControl',
  component: TileSegmentControl,
  parameters: { layout: 'centered' },
  render: args => {
    const [selectedId, setSelectedId] = useState(args.selectedId);
    return (
      <div style={{ width: 345 }}>
        <TileSegmentControl {...args} selectedId={selectedId} onChange={setSelectedId} />
      </div>
    );
  },
  args: { options: [...options], selectedId: 'light' },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const ThemePicker: Story = {};
