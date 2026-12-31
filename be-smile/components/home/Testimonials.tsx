import React from "react";
import { Star, Quote, ExternalLink } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { TESTIMONIALS } from "@/lib/constants";

export default function Testimonials() {
  const scrollingReviews = [
    ...TESTIMONIALS.map((item) => ({ ...item, isDuplicate: false })),
    ...TESTIMONIALS.map((item) => ({ ...item, isDuplicate: true })),
  ];

  return (
    <section id="testimonials" className="py-14 sm:py-20 bg-white relative overflow-hidden">
      {/* Decorative background shapes */}
      <div className="absolute top-1/2 left-0 w-72 h-72 rounded-full bg-[#FFAA18]/5 blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full bg-[#10B9C3]/5 blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Parent Testimonials"
          badgeVariant="orange"
          className="mb-8 sm:mb-12"
          title={
            <span>
              What Parents{" "}
              <span className="text-[#FFAA18] relative">
                Say About Us
                <svg
                  className="absolute -bottom-1.5 left-0 w-full"
                  height="6"
                  viewBox="0 0 100 6"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M1 4.5C25 1.5 75 1.5 99 4.5"
                    stroke="#7A43D8"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </span>
          }
          subtitle="Real Google reviews from families who trusted Be Smile with their children's growth and development."
          align="center"
        />

        {/* Auto-scrolling Single-line Reviews (contained with left/right side space) */}
        <div className="relative w-full overflow-hidden motion-reduce:overflow-x-auto py-3">
          {/* Soft fade edges */}
          <div className="hidden sm:block pointer-events-none absolute inset-y-0 left-0 w-10 md:w-14 bg-gradient-to-r from-white to-transparent z-10" />
          <div className="hidden sm:block pointer-events-none absolute inset-y-0 right-0 w-10 md:w-14 bg-gradient-to-l from-white to-transparent z-10" />

          <div className="flex w-max flex-nowrap items-stretch gap-4 sm:gap-5 pr-4 sm:pr-5 animate-marquee">
            {scrollingReviews.map((testimonial) => (
              <div
                key={testimonial.isDuplicate ? `${testimonial.id}-dup` : testimonial.id}
                aria-hidden={testimonial.isDuplicate || undefined}
                className="shrink-0 w-[260px] sm:w-[290px] lg:w-[310px] bg-[#FFF8E9]/40 rounded-2xl p-4 sm:p-5 border border-[#FFE2A6]/70 shadow-sm shadow-amber-950/5 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between relative group"
              >
                {/* Quote Mark Icon */}
                <div className="mb-3 flex items-center justify-between">
                  <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-white flex items-center justify-center text-[#FFAA18] shadow-xs">
                    <Quote className="w-4 h-4 rotate-180" />
                  </div>

                  {/* 5-Star Rating */}
                  <div className="flex items-center gap-0.5 text-[#FFAA18]">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-[#FFAA18]" />
                    ))}
                  </div>
                </div>

                {/* Testimonial Quote */}
                <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed font-normal mb-4 italic flex-1">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>

                {/* Reviewer Info & Avatar */}
                <div className="flex items-center justify-between gap-2.5 pt-3 border-t border-amber-200/50">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div
                      className={`w-9 h-9 rounded-full ${testimonial.avatarBg} text-white font-bold text-xs flex items-center justify-center shadow-xs shrink-0`}
                    >
                      {testimonial.avatarInitials}
                    </div>

                    <div className="flex flex-col min-w-0">
                      <span className="text-xs sm:text-[13px] font-extrabold text-[#102A5C] truncate">
                        {testimonial.name}
                      </span>
                      {testimonial.parentOf ? (
                        <span className="text-[11px] text-[#7A43D8] font-semibold">
                          {testimonial.parentOf}
                        </span>
                      ) : (
                        <span className="text-[11px] text-[#7A43D8] font-semibold">
                          {testimonial.source ?? "Google Review"}
                        </span>
                      )}
                      <span className="text-[10px] text-slate-500">
                        {testimonial.therapyType ?? testimonial.timeAgo}
                      </span>
                    </div>
                  </div>

                  {testimonial.reviewUrl && (
                    <a
                      href={testimonial.reviewUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      tabIndex={testimonial.isDuplicate ? -1 : undefined}
                      aria-label={`View ${testimonial.name}'s Google review`}
                      className="w-7 h-7 rounded-full bg-white border border-amber-200/70 flex items-center justify-center text-slate-500 hover:text-[#102A5C] hover:border-[#FFAA18] transition-colors shrink-0"
                    >
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
