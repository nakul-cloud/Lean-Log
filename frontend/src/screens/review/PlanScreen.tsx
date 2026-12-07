import React from 'react';

import { PlaceholderScreenShell } from '../../components/ui/PlaceholderScreenShell';
import { APP_STRINGS } from '../../config/strings';

export function PlanScreen(): React.ReactElement {
  return (
    <PlaceholderScreenShell
      title={APP_STRINGS.screens.planTitle}
      description={APP_STRINGS.placeholders.planSubtitle}
    />
  );
}
