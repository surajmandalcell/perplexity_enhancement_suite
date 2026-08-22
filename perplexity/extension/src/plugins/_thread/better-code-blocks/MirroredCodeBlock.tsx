import { useMirroredCodeBlockContext } from "@/plugins/_thread/better-code-blocks/MirroredCodeBlockContext";
import BaseCodeBlockWrapper from "@/plugins/_thread/better-code-blocks/variants/base/Wrapper";

export default function MirroredCodeBlock() {
  const { codeBlock } = useMirroredCodeBlockContext();

  if (!codeBlock) return null;

  return <BaseCodeBlockWrapper />;
}
