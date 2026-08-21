import { Button } from "@/components/ui/button";
import { persistentQueryClient } from "@/entrypoints/contexts/content-scripts/services/persistent-query-client";
import useToggleButtonText from "@/hooks/useToggleButtonText";

export default function ClearRemoteResourcesCache() {
  const [buttonText, setButtonText] = useToggleButtonText({
    defaultText: "Clear cache",
  });

  return (
    <Button
      variant="outline"
      onClick={async () => {
        await persistentQueryClient.wipe();
        setButtonText("Cache cleared");
      }}
    >
      {buttonText}
    </Button>
  );
}
