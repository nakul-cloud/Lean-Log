import React from 'react';

import { PlaceholderScreenShell } from '../../components/ui/PlaceholderScreenShell';
import { APP_STRINGS } from '../../config/strings';

export function WorkoutScreen(): React.ReactElement {
  return (
    <PlaceholderScreenShell
      title={APP_STRINGS.screens.trainTitle}
      description={APP_STRINGS.placeholders.trainSubtitle}
    />
  );
}
