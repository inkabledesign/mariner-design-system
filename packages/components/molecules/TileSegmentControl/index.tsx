import React, { Fragment } from 'react';
import Column from '../../atoms/Column';
import Divider from '../../atoms/Divider';
import Icon from '../../atoms/Icon';
import PressableStyled from '../../atoms/PressableStyled';
import Row from '../../atoms/Row';
import TextStyled from '../../atoms/TextStyled';
import type { TileSegmentControlProps } from './index.types';

/**
 * TileSegmentControl Component (Molecule)
 *
 * A bordered row of equal-width icon tiles (e.g. Light / Dark / System theme
 * picker). The selected tile is filled with brand-primary-5 and tinted brand
 * primary; the others sit on the light surface. Selection is controlled.
 * Source: Mariner-Library / Molecules / TileSegmentControl (Figma).
 *
 * @example
 * <TileSegmentControl
 *   options={[
 *     { id: 'light', label: 'Light', iconName: 'ico-light' },
 *     { id: 'dark', label: 'Dark', iconName: 'ico-dark' },
 *   ]}
 *   selectedId={mode}
 *   onChange={setMode}
 * />
 */
const TileSegmentControl = <T extends string>({
  options,
  selectedId,
  onChange,
  themeMode = 'light',
  className = '',
}: TileSegmentControlProps<T>) => (
  <Row
    className={`w-full items-stretch overflow-hidden rounded-xs border border-brand-primary-10 ${className}`.trim()}>
    {options.map((option, index) => {
      const isActive = option.id === selectedId;
      const fg = isActive ? 'text-text-primary' : 'text-text-dark-secondary';

      return (
        <Fragment key={option.id}>
          {index > 0 && <Divider type="vertical" className="bg-brand-primary-10" />}
          <PressableStyled
            accessibilityRole="radio"
            accessibilityState={{ checked: isActive }}
            onPress={() => onChange(option.id)}
            className={`flex-1 border-0 p-0 ${isActive ? 'bg-brand-primary-5' : 'bg-material-surface-light'}`}>
            <Column className="h-[72px] items-center gap-xs p-md">
              <Icon iconName={option.iconName} color={fg} className="h-8 w-8" themeMode={themeMode} />
              <TextStyled textStyle="label" textAlign="center" className={fg}>
                {option.label}
              </TextStyled>
            </Column>
          </PressableStyled>
        </Fragment>
      );
    })}
  </Row>
);

export default TileSegmentControl;
