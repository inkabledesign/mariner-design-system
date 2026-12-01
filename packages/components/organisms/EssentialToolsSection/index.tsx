import React from 'react';
import Column from '../../atoms/Column';
import Row from '../../atoms/Row';
import ViewStyled from '../../atoms/ViewStyled';
import TextStyled from '../../atoms/TextStyled';
import Icon from '../../atoms/Icon';
import PressableStyled from '../../atoms/PressableStyled';
import type { EssentialToolsSectionProps } from './index.types';

/**
 * EssentialToolsSection Component (Organism)
 *
 * A titled 2-column grid of tool cards (icon + title + description).
 * Presentational — navigation is passed via each tool's onPress.
 * Source: mariner-edu organisms/EssentialToolsSection (simplified — CardTool
 * inlined as an icon card; SectionTitle → TextStyled heading5).
 *
 * @example
 * <EssentialToolsSection tools={[{ id: '1', iconName: 'ico-clock', title: 'Distress procedures' }]} />
 */
const EssentialToolsSection = ({
  tools,
  className = '',
}: EssentialToolsSectionProps) => (
  <Column className={`gap-sm ${className}`.trim()}>
  
      <Column className="w-full max-w-[600px] mx-auto">
        {tools.map(tool => (
          <ViewStyled key={tool.id} className="w-full pb-md">
            <PressableStyled onPress={tool.onPress}>
              <Row className="gap-md rounded-sm bg-material-surface-0 border border-brand-accent-20 p-md">
                <ViewStyled className="bg-material-surface-light">
                  <Icon iconName={tool.iconName} color="text-text-dark-primary" className="w-12 h-12" />
                </ViewStyled>
                <Column className="">
                  <TextStyled textStyle="heading5" className="text-material-surface-100">
                    {tool.title}
                  </TextStyled>
                  <TextStyled textStyle="footnote" className="text-material-surface-60">
                    {tool.description || 'Description'}
                  </TextStyled>
                </Column>
              </Row>
            </PressableStyled>
          </ViewStyled>
        ))}
      </Column>
    
  </Column>
);

export default EssentialToolsSection;
