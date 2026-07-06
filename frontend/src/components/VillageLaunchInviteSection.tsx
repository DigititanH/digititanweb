import { Button } from "@/components/ui/button";

type VillageLaunchInviteSectionProps = {
  removeJoinVillage?: boolean;
  useAscImage?: boolean;
  ctaLabel?: string;
  showAscInfo?: boolean;
  ctaHref?: string;
  variant?: "default" | "asc" | "preorder";
};

const VillageLaunchInviteSection = ({
  removeJoinVillage = false,
  useAscImage = false,
  ctaLabel = "Village NetAcad Academy Registration",
  showAscInfo = false,
  ctaHref = "https://forms.office.com/Pages/ResponsePage.aspx?id=DQSIkWdsW0yxEjajBLZtrQAAAAAAAAAAAAO__oJs_XlUMlc0REVGOUVBSVowUkdZVDlDOTlCQjBOTC4u",
  variant = "default",
}: VillageLaunchInviteSectionProps) => {
  const isAscInfo = showAscInfo || variant === "asc";
  const isPreorder = variant === "preorder";

  const badgeText = isPreorder
    ? "Buy a T-Shirt and support the Village NetAcad"
    : "Village NetAcad Academy Registration";

  const headingText = isPreorder
    ? "Pre-order sales"
    : removeJoinVillage
      ? "NetAcad Academy Registration"
      : "Join Village NetAcad Academy Registration";

  const paragraphOne = isPreorder
    ? "Digititan pre-order t-shirt sales are a fundraising drive to support the Village NetAcad Academy and help expand digital skills opportunities in local communities."
    : isAscInfo
      ? "Digititan ASC registration supports schools, youth programmes, and community hubs with a structured model for digital-skills delivery and programme rollout."
      : "Digititan invites schools, youth, community leaders, and local partners to Village NetAcad Academy Registration. This initiative introduces accessible digital learning pathways focused on networking, ICT fundamentals, and employability skills for the next generation.";

  const paragraphTwo = isPreorder
    ? "Every t-shirt pre-order contributes to programme resources, learner support, and community-based academy activities that strengthen long-term impact."
    : isAscInfo
      ? "ASC means Academy Support Center - a support framework that provides onboarding guidance, facilitator enablement, learner support, and clearer pathways to certification and employability outcomes."
      : "The programme will showcase benefits, registration guidance, and partnership opportunities to help communities participate in South Africa's digital economy.";

  const resolvedCtaLabel = isPreorder ? "Pre-order Sales" : ctaLabel;

  return (
    <section className="section-padding !pt-0 !pb-0 bg-white">
      <div className="container-tight">
        <div className="grid items-center gap-8 rounded-2xl border border-primary/10 bg-slate-50 p-5 md:grid-cols-2 md:p-8">
          <div>
            <span className="inline-block rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-accent">
              {badgeText}
            </span>
            <h3 className="mt-3 font-display text-2xl font-bold text-primary md:text-3xl">
              {headingText}
            </h3>
            <p className="mt-4 text-muted-foreground leading-relaxed">{paragraphOne}</p>
            <p className="mt-3 text-muted-foreground leading-relaxed">{paragraphTwo}</p>
          </div>
          <div className="rounded-xl border border-primary/10 bg-white p-2">
            <img
              src={
                isPreorder
                  ? "/images/t6"
                  : useAscImage
                    ? "/images/ASC.jpeg"
                    : "/images/Invite.png"
              }
              alt={
                isPreorder
                  ? "Digititan pre-order sales"
                  : useAscImage
                    ? "Digititan ASC"
                    : "Village NetAcad Academy Registration"
              }
              className="h-auto max-h-[520px] w-full rounded-lg object-contain"
            />
          </div>
          <div className="md:col-span-2 flex justify-center">
            <Button asChild variant="gold" className="mt-2">
              <a
                href={ctaHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                {resolvedCtaLabel}
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VillageLaunchInviteSection;
