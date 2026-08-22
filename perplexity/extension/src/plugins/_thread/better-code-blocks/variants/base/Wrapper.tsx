import { useMirroredCodeBlockContext } from "@/plugins/_thread/better-code-blocks/MirroredCodeBlockContext";
import BetterCodeBlockHeader from "@/plugins/_thread/better-code-blocks/variants/base/Header";
import HighlightedCodeWrapper from "@/plugins/_thread/better-code-blocks/variants/HighlightedCode";

export default function BaseCodeBlockWrapper() {
  const { maxHeight, maxWidth } = useMirroredCodeBlockContext();

  return (
    <div
      className={cn(
        "x:relative x:my-4 x:flex x:flex-col x:rounded-lg x:border x:border-border/50 x:bg-secondary x:font-mono x:transition-all",
        {
          "x:overflow-hidden": maxHeight === 0,
          "x:w-(--max-width-percentage)": maxWidth > 0,
        },
      )}
      style={{
        maxWidth: maxWidth > 0 ? `${maxWidth}%` : undefined,
      }}
    >
      <BetterCodeBlockHeader />
      <HighlightedCodeWrapper />
    </div>
  );
}
