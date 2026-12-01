import type { ReactNode } from 'react';

import { IconButton } from '@slotted/react/button';
import { Icon } from '@slotted/react/icon';
import { Tooltip, TooltipContent, TooltipLayer, TooltipTrigger } from '@slotted/react/tooltip';

interface AppearanceActionProps {
  label: string;
  disabled?: boolean | undefined;
  children: ReactNode;
  onClick: () => void;
}

/** One icon command of the inspector's header, named by its tooltip. */
export default function AppearanceAction({
  label,
  disabled,
  children,
  onClick,
}: AppearanceActionProps) {
  return (
    <Tooltip describes="label">
      <TooltipTrigger
        render={(props) => (
          <IconButton {...props} variant="ghost" disabled={disabled} onClick={onClick}>
            <Icon>{children}</Icon>
          </IconButton>
        )}
      />
      <TooltipLayer>
        <TooltipContent>{label}</TooltipContent>
      </TooltipLayer>
    </Tooltip>
  );
}
