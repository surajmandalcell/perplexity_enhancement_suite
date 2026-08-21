import { H1 } from "@/components/ui/typography";

export default function MultiLingualSupport() {
  return (
    <div className="x:mx-auto x:flex x:max-w-2xl x:flex-col x:items-center x:gap-4 x:px-2 x:md:gap-8 x:md:px-4">
      <H1 className="x:text-center x:text-balance">Multilingual Support</H1>
      <div className="x:w-full x:text-center x:text-balance x:text-foreground">
        Translations are machine generated, so some will read oddly. Open an
        issue if one is wrong, or switch to English.
      </div>
    </div>
  );
}
