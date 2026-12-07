import type { LinkItem } from "@/data/profile";
import LinkCard from "@/components/LinkCard";

type Props = { links: LinkItem[] };

export default function LinkList({ links }: Props) {
  return (
    <ul className="mt-8 flex w-full flex-col gap-6">
      {links.map((link) => (
        <LinkCard key={link.id} link={link} />
      ))}
    </ul>
  );
}
