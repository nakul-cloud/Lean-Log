import React from 'react';

import { PlaceholderScreenShell } from '../../components/ui/PlaceholderScreenShell';
import { APP_STRINGS } from '../../config/strings';

export function ProgressScreen(): React.ReactElement {
  return (
    <PlaceholderScreenShell
      title={APP_STRINGS.screens.progressTitle}
      description={APP_STRINGS.placeholders.progressSubtitle}
    />
  );
}
