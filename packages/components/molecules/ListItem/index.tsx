import React from "react";
import { View } from "react-native";
import Avatar from "../Avatar";
import Badge from "../Badge";
import CircleProgress from "../../atoms/CircleProgress";
import Column from "../../atoms/Column";
import Icon from "../../atoms/Icon";
import PressableStyled from "../../atoms/PressableStyled";
import Row from "../../atoms/Row";
import TextStyled from "../../atoms/TextStyled";
import ToggleSwitch from "../../atoms/ToggleSwitch";
import type { ListItemProps } from "./index.types";

type RadioIndicatorProps = {
  checked: boolean;
  onPress?: () => void;
};

const RadioIndicator = ({ checked, onPress }: RadioIndicatorProps) => {
  const indicator = (
    <Icon
      iconName={checked ? "ico-radio-on" : "ico-radio-off"}
      color="text-brand-primary-100"
      className="h-9 w-9"
    />
  );

  if (!onPress) return indicator;

  return (
    <PressableStyled
      accessibilityRole="radio"
      accessibilityState={{ checked }}
      className="h-9 w-9 items-center justify-center border-0 bg-transparent p-0"
      hitSlop={4}
      onPress={onPress}
    >
      {indicator}
    </PressableStyled>
  );
};

/**
 * ListItem Component (Molecule)
 *
 * A configurable list row with optional leading and trailing slots plus a
 * label/title/caption text stack. Every element renders conditionally —
 * provide a prop to show it, omit it to hide it.
 * Source: Mariner-Library / Molecules / List/ListItem (Figma).
 *
 * @example
 * <ListItem label="Label" title="Text" leading="icon" trailing="icon" />
 */
const ListItem = ({
  label,
  labelColor = "text-brand-primary-100",
  title,
  caption,
  value,
  leading,
  leadingIconName,
  leadingIconColor = "text-brand-primary-100",
  leadingProgress,
  avatarImageUrl,
  avatarIconName,
  trailing,
  trailingIconOne = "ico-chevron-right",
  trailingIconTwo,
  trailingIconColor = "text-brand-primary-100",
  badgeLabel,
  badgeVariant = "primary",
  badgeIconName,
  checked = false,
  onToggle,
  onPress,
  isLastItem = false,
  themeMode = "light",
  className = "",
}: ListItemProps) => {
  const handleToggle = onToggle ? () => onToggle(!checked) : undefined;

  // A switch row behaves like a settings row: the whole row is the toggle
  // target and the Switch is display-only, so taps anywhere register once on
  // every platform. A row with its own onPress keeps the Switch interactive.
  const toggleable = Boolean(onToggle) && (leading === "switch" || trailing === "switch");
  const rowIsToggle = toggleable && !onPress;
  const pressHandler = onPress ?? (rowIsToggle ? handleToggle : undefined);
  const switchInteractive = !rowIsToggle;

  // A consumer-supplied `bg-*` class is a deliberate surface override — the
  // default surface must be dropped entirely, since stylesheet order (not
  // className order) decides conflicting utilities.
  const surfaceClass = /(^|\s)bg-/.test(className) ? '' : 'bg-material-surface-light';
  const borderClass = isLastItem ? '' : 'border-b border-brand-primary-10';

  const leadingContent = (() => {
    switch (leading) {
      case "avatar":
        return (
          <Avatar
            size={36}
            imageUrl={avatarImageUrl}
            iconName={avatarIconName}
          />
        );
      case "switch":
        return (
          <View pointerEvents={switchInteractive ? "auto" : "none"}>
            <ToggleSwitch
              checked={checked}
              onToggle={onToggle}
              themeMode={themeMode}
            />
          </View>
        );
      case "radio":
        return <RadioIndicator checked={checked} onPress={handleToggle} />;
      case "icon": {
        if (!leadingIconName && leadingProgress == null) return null;
        return (
          <Row className="relative h-7 w-7 items-center justify-center">
            {leadingIconName && (
              <Icon
                iconName={leadingIconName}
                color={leadingIconColor as any}
                className="h-md w-md"
              />
            )}
            {leadingProgress != null && (
              <Row className="absolute inset-0 items-center justify-center">
                <CircleProgress
                  progress={leadingProgress}
                  progressColor="text-brand-primary-100"
                  railColor="text-brand-primary-20"
                  size={28}
                  strokeWidth={2.24}
                />
              </Row>
            )}
          </Row>
        );
      }
      default:
        return null;
    }
  })();

  const hasTrailingContent = Boolean(value || trailing || badgeLabel);

  const content = (
    <Row
      className={`min-h-[52px] w-full items-center gap-md ${borderClass} ${surfaceClass} px-md py-sm ${className}`.trim()}
    >
      {leadingContent && (
        <Row className="shrink-0 items-center gap-[10px]">{leadingContent}</Row>
      )}

      <Column className="min-w-0 flex-1 items-start">
        {label && (
          <Row className="h-[18px] w-full items-center">
            <TextStyled
              textStyle="label"
              className={`text-left ${labelColor}`}
            >
              {label}
            </TextStyled>
          </Row>
        )}
        {title && (
          <TextStyled
            textStyle="heading6"
            className="w-full text-left text-text-dark-primary"
          >
            {title}
          </TextStyled>
        )}
        {caption && (
          <TextStyled
            textStyle="caption"
            className="w-full text-left text-material-surface-60"
          >
            {caption}
          </TextStyled>
        )}
      </Column>

      {hasTrailingContent && (
        <Row className="shrink-0 items-center gap-[10px]">
          {value && (
            <Row className="items-center justify-center">
              <TextStyled
                textStyle="heading6"
                numberOfLines={1}
                className="text-material-surface-60"
              >
                {value}
              </TextStyled>
            </Row>
          )}
          {trailing === "switch" && (
            <View pointerEvents={switchInteractive ? "auto" : "none"}>
              <ToggleSwitch
                checked={checked}
                onToggle={onToggle}
                themeMode={themeMode}
              />
            </View>
          )}
          {trailing === "radio" && (
            <RadioIndicator checked={checked} onPress={handleToggle} />
          )}
          {badgeLabel && (
            <Badge
              label={badgeLabel}
              variant={badgeVariant}
              size="sm"
              iconName={badgeIconName}
              themeMode={themeMode}
            />
          )}
          {trailing === "icon" && trailingIconTwo && (
            <Icon
              iconName={trailingIconTwo}
              color={trailingIconColor as any}
              className="h-md w-md"
            />
          )}
          {trailing === "icon" && (
            <Icon
              iconName={trailingIconOne}
              color={trailingIconColor as any}
              className="h-md w-md"
            />
          )}
        </Row>
      )}
    </Row>
  );

  if (!pressHandler) return content;

  return (
    <PressableStyled
      accessibilityRole={rowIsToggle ? "switch" : "button"}
      accessibilityState={rowIsToggle ? { checked } : undefined}
      className="w-full border-0 bg-transparent p-0"
      onPress={pressHandler}
    >
      {content}
    </PressableStyled>
  );
};

export default ListItem;
