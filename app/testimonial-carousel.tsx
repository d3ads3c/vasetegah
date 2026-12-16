"use client";

import { useState } from "react";

const testimonials = [
  {
    name: "النا کاوه",
    role: "طراح تجربه کاربری",
    quote:
      "از روزی که از واسطه‌گاه استفاده می‌کنم، مدیریت هزینه‌هایم خیلی ساده‌تر شده. انتقال پول سریع است و همه چیز با خیال راحت انجام می‌شود.",
    avatar: "/customer-elena.svg",
  },
  {
    name: "آرمان رضایی",
    role: "مدیر محصول",
    quote:
      "همه حساب‌هایم را یک‌جا می‌بینم و برای پرداخت‌های روزانه دیگر بین چند اپلیکیشن جابه‌جا نمی‌شوم.",
    avatar: "/customer-arman.svg",
  },
  {
    name: "سارا محمدی",
    role: "کارآفرین",
    quote:
      "طراحی تمیز و کاربردی است. اعلان‌های لحظه‌ای هم کمک می‌کند همیشه بدانم پولم کجا و چطور خرج شده.",
    avatar: "/customer-sara.svg",
  },
];

export default function TestimonialCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = testimonials[activeIndex];
  const previous = testimonials[(activeIndex + testimonials.length - 1) % testimonials.length];
  const next = testimonials[(activeIndex + 1) % testimonials.length];
  const currentCount = new Intl.NumberFormat("fa-IR", { minimumIntegerDigits: 2 }).format(activeIndex + 1);

  return (
    <>
      <div className="mt-9 grid grid-cols-[150px_minmax(0,620px)_150px] items-center justify-center gap-[18px] max-[900px]:grid-cols-[100px_minmax(0,1fr)_100px] max-[900px]:gap-3 max-[650px]:mt-[27px] max-[650px]:grid-cols-2 max-[650px]:gap-[9px]">
        <div
          className="h-[160px] rounded-[10px] bg-cover bg-center max-[900px]:h-[135px] max-[650px]:h-[105px] max-[650px]:[grid-column:1] max-[650px]:[grid-row:2]"
          role="img"
          aria-label={`تصویر ${previous.name}`}
          style={{ backgroundImage: `url("${previous.avatar}")` }}
        />
        <article className="min-h-[210px] rounded-[13px] border border-[#e8e8e5] bg-white px-[30px] pb-[21px] pt-[25px] shadow-[0_12px_32px_rgb(28_32_31_/_4%)] max-[650px]:[grid-column:1/-1] max-[650px]:[grid-row:1] max-[650px]:min-h-0 max-[650px]:p-[19px]" aria-live="polite">
          <div className="flex items-center gap-[9px]"><span className="text-sm tracking-[2px] text-[#edac3d]">★★★★★</span><b className="text-[9px] font-medium text-[#535858]">۵ از ۵</b></div>
          <blockquote className="my-4 mb-[19px] text-[13px] leading-[2] text-[#373b3a] max-[650px]:my-3 max-[650px]:mb-[15px] max-[650px]:text-[11px]">«{current.quote}»</blockquote>
          <div className="flex items-center gap-[9px]">
            <div
              className="h-[33px] w-[33px] rounded-full bg-cover bg-center"
              role="img"
              aria-label={`تصویر ${current.name}`}
              style={{ backgroundImage: `url("${current.avatar}")` }}
            />
            <div className="flex flex-col gap-[3px]"><strong className="text-[9px]">{current.name}</strong><small className="text-[8px] text-[#8b908e]">{current.role}</small></div>
            <span className="mr-auto font-serif text-[42px] leading-[0.7] text-[#ffb184]">”</span>
          </div>
        </article>
        <div
          className="h-[160px] rounded-[10px] bg-cover bg-center max-[900px]:h-[135px] max-[650px]:h-[105px] max-[650px]:[grid-column:2] max-[650px]:[grid-row:2]"
          role="img"
          aria-label={`تصویر ${next.name}`}
          style={{ backgroundImage: `url("${next.avatar}")` }}
        />
      </div>
      <div className="mt-[22px] flex items-center justify-center gap-3 max-[650px]:mt-4">
        <button
          type="button"
          aria-label="نظر قبلی"
          className="grid h-[27px] w-[27px] place-items-center rounded-full border border-[#d6d8d6] bg-transparent text-xs text-[#5e6362] transition hover:border-[#17191a] hover:text-[#17191a]"
          onClick={() => setActiveIndex((activeIndex + testimonials.length - 1) % testimonials.length)}
        >
          →
        </button>
        <span className="flex items-center gap-1" aria-label="انتخاب نظر">
          {testimonials.map((testimonial, index) => (
            <button
              type="button"
              key={testimonial.name}
              className={`h-[5px] rounded-[5px] bg-[#c8cbca] p-0 transition-all ${index === activeIndex ? "w-[18px] bg-[#191c1d]" : "w-[5px]"}`}
              aria-label={`نمایش نظر ${testimonial.name}`}
              aria-pressed={index === activeIndex}
              onClick={() => setActiveIndex(index)}
            />
          ))}
        </span>
        <span className="text-[8px] text-[#888d8b]">{currentCount} / ۰۳</span>
        <button
          type="button"
          aria-label="نظر بعدی"
          className="grid h-[27px] w-[27px] place-items-center rounded-full border border-[#d6d8d6] bg-transparent text-xs text-[#5e6362] transition hover:border-[#17191a] hover:text-[#17191a]"
          onClick={() => setActiveIndex((activeIndex + 1) % testimonials.length)}
        >
          ←
        </button>
      </div>
    </>
  );
}
