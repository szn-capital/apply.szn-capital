import IClosedEmbed from './IClosedEmbed';
import { ScrollFadeIn } from './ScrollAnimations';

// Full-width "book your call" block: small eyebrow + headline above a wide iClosed embed.
// The embed needs ~1000px+ width for iClosed's side-by-side form + calendar layout.
export default function BookCallSection({ id }: { id?: string }) {
    return (
        <section id={id} data-booking className="-scroll-mt-20 px-4 py-[clamp(80px,12vh,140px)]">
            <div className="max-w-[1180px] mx-auto flex flex-col items-center gap-[clamp(40px,6vh,72px)]">
                <ScrollFadeIn direction="up" duration={0.8}>
                    <div className="flex flex-col items-center gap-4 text-center">
                        <span className="text-xs md:text-sm uppercase tracking-[0.3em] text-gray-500 font-medium">
                            Book your call
                        </span>
                        <h2 className="max-w-[16em] text-balance text-3xl md:text-5xl font-sans font-medium text-white -tracking-[0.03em]">
                            Speak to a coach to see if you&apos;re the right <span className="accent-serif">fit</span>
                        </h2>
                        <p className="text-[15px] md:text-[17px] font-sans font-normal text-[#9CA1B2] leading-relaxed max-w-[38em] text-balance">
                            Why $10k? One payout can be luck. <strong className="font-medium text-white">$10k in payouts means your trading is consistent, not a fluke.</strong> That&apos;s the bar we hold ourselves to.
                        </p>
                    </div>
                </ScrollFadeIn>
                <IClosedEmbed className="self-stretch" />
            </div>
        </section>
    );
}
