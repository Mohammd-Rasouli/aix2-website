import { consultancy as content } from '@/content/pages';
import { PageShell } from '@/components/page/PageShell';
import { PageHero } from '@/components/page/PageHero';
import { Blocks } from '@/components/page/Blocks';
import { EngagementArc } from '@/components/consultancy/EngagementArc';
import { Credentials } from '@/components/consultancy/Credentials';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata(content.seo, content.route);

/** Consultancy (CC-82): the hero with the engagement drawing, who you work with, then the blocks. */
export default function Page() {
  const h = content.hero;
  return (
    <PageShell page={content.route}>
      <PageHero name={h.name} what={h.what} title={h.title} subhead={h.subhead} actions={h.actions} aside={<EngagementArc />} location={content.route} />
      <Credentials />
      <Blocks blocks={content.blocks} start={1} />
    </PageShell>
  );
}
