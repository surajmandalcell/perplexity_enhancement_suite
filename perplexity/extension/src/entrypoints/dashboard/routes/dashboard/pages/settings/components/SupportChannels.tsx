import { PROJECT } from "@/components/Credits";
import { Button } from "@/components/ui/button";

import TablerBrandGithub from "~icons/tabler/brand-github";

export default function SupportChannels() {
  return (
    <Button asChild variant="outline" className="x:w-max">
      <a href={PROJECT.issuesUrl} target="_blank" rel="noreferrer">
        <TablerBrandGithub className="x:mr-2 x:size-4" />
        <span>Open an issue</span>
      </a>
    </Button>
  );
}
