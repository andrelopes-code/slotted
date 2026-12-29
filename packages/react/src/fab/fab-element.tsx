import type { ReactNode } from 'react';

import type { FabButtonRootProps } from './fab.types';

interface FabElementProps extends FabButtonRootProps {
  readonly render?: ((props: FabButtonRootProps) => ReactNode) | undefined;
}

/** The router's own link, a link where there is an address, and a button otherwise. */
export function FabElement({ render, ...props }: FabElementProps) {
  if (render !== undefined) return render(props);
  if (props.href !== undefined) return <a {...props} />;

  return <button {...props} type="button" />;
}
