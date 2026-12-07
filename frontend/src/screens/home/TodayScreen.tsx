import React from 'react';

import { PlaceholderScreenShell } from '../../components/ui/PlaceholderScreenShell';
import { APP_STRINGS } from '../../config/strings';

export function TodayScreen(): React.ReactElement {
  return (
    <PlaceholderScreenShell
      title={APP_STRINGS.screens.todayTitle}
      description={APP_STRINGS.placeholders.todaySubtitle}
    />
  );
}
