"use client";

import { GitHubCalendar } from "react-github-calendar";

const theme = {
  dark: ["#141414", "#2a2a2a", "#4a4a4a", "#8a8a8a", "#f2f2f2"],
};

export function HomeActivity() {
  return (
    <div className="overflow-x-auto">
      <GitHubCalendar
        username="MRIARC-08"
        theme={theme}
        colorScheme="dark"
        blockSize={9}
        blockMargin={3}
        fontSize={11}
        hideColorLegend
      />
    </div>
  );
}
