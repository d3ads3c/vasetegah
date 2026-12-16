import type { ReactNode } from "react";
import TestimonialCarousel from "./testimonial-carousel";

const nav = [
  ["خانه", "#home"],
  ["درباره ما", "#about"],
  ["خدمات", "#features"],
  ["امنیت", "#trust"],
  ["دیدگاه کاربران", "#testimonials"],
];

const tabs = [
  "بینش مالی هوشمند",
  "امنیت پیشرفته",
  "انتقال آنی پول",
  "پرداخت بدون دردسر",
];

const transactions = [
  ["خرید مواد غذایی", "− ۴۰۰٬۰۰۰"],
  ["کافه", "− ۱۲۰٬۰۰۰"],
  ["واریز حقوق", "+ ۸٬۰۰۰٬۰۰۰"],
  ["اشتراک ماهانه", "− ۹۹٬۰۰۰"],
];

const benefits = [
  {
    title: "پرداخت‌های آنی",
    text: "واریز و انتقال در چند ثانیه، بدون اصطکاک.",
    color: "bg-[#c6efc0]",
  },
  {
    title: "تجربه‌ای ساده",
    text: "رابطی مدرن که بانکداری را برای همه آسان می‌کند.",
    color: "bg-[#ffccb5]",
  },
  {
    title: "دسترسی جهانی",
    text: "مدیریت مالی در هر جای دنیا با پشتیبانی چندارزی.",
    color: "bg-[#e2c2f4]",
  },
];

const partners = ["دیجی‌کالا", "تپسی", "اسنپ‌فود", "طاقچه", "ازکی", "باسلام"];
const tilt = [
  "-rotate-6",
  "rotate-3",
  "-rotate-3",
  "rotate-6",
  "-rotate-2",
  "rotate-12",
];

const stats = [
  ["۵۰۰ هزار+", "تراکنش روزانه"],
  ["۱۵۰+", "شهر تحت پوشش"],
  ["۹۹٫۹٪", "پایداری خدمات"],
];

const footer = [
  ["واسطه‌گاه", ["درباره ما", "فرصت‌های شغلی", "اخبار و رسانه"]],
  ["محصولات", ["حساب دیجیتال", "انتقال آنی", "حساب کسب‌وکار", "درگاه پرداخت"]],
  ["پشتیبانی", ["مرکز پشتیبانی", "تماس با ما", "وضعیت سامانه", "امنیت"]],
] as const;


const container = "mx-auto w-full max-w-[1440px]";
const gutter = "px-5 md:px-12";

function Button({
  href,
  children,
  dark,
}: {
  href: string;
  children: ReactNode;
  dark?: boolean;
}) {
  return (
    <a
      href={href}
      className={`inline-flex items-center gap-2 rounded-lg px-5 py-3 text-xs font-bold transition hover:-translate-y-0.5 ${
        dark
          ? "bg-[#1e2223] text-white"
          : "bg-[#ffad7c] text-[#181716] hover:bg-[#ffc09a]"
      }`}
    >
      {children} <span aria-hidden>↖</span>
    </a>
  );
}

function Heading({
  children,
  center,
  light,
}: {
  children: ReactNode;
  center?: boolean;
  light?: boolean;
}) {
  return (
    <h2
      className={`text-3xl font-semibold leading-[1.4] tracking-tight md:text-[42px] ${center ? "text-center" : ""} ${
        light ? "text-white" : "text-[#151718]"
      }`}
    >
      {children}
    </h2>
  );
}

function Avatars({ size = "h-7 w-7" }: { size?: string }) {
  const colors = ["bg-[#e8b497]", "bg-[#c0d5ca]", "bg-[#d8c3b4]"];
  return (
    <div className="flex" aria-hidden>
      {["م", "س", "ع"].map((c, i) => (
        <span
          key={c}
          className={`${size} ${colors[i]} -me-2 grid place-items-center rounded-full border-2 border-white text-[10px] font-bold text-[#242323]`}
        >
          {c}
        </span>
      ))}
    </div>
  );
}

function Toggle() {
  return (
    <i
      className="relative inline-block h-5 w-9 rounded-full bg-[#222]"
      aria-hidden
    >
      <b className="absolute start-1 top-1 h-3 w-3 rounded-full bg-[#ffad7c]" />
    </i>
  );
}

function Logo() {
  return (
    <a
      href="#home"
      className="inline-flex items-center gap-2 text-base font-bold"
      aria-label="واسطه‌گاه، صفحه اصلی"
    >
      <span
        className="flex h-7 w-7 items-center justify-center gap-0.5 rounded-lg border border-[#ffb082]"
        aria-hidden
      >
        <i className="h-2 w-[3px] rounded bg-[#ffb082]" />
        <i className="h-3.5 w-[3px] rounded bg-[#ffb082]" />
        <i className="h-2.5 w-[3px] rounded bg-[#ffb082]" />
      </span>
      واسطه‌گاه
    </a>
  );
}

function BankCard({ className = "" }: { className?: string }) {
  return (
    <div
      className={`bank-card flex h-40 w-64 flex-col justify-between rounded-2xl border border-white/20 p-5 text-[#e6e8e8] shadow-[0_30px_60px_rgb(0_0_0_/_60%)] ${className}`}
      aria-hidden
    >
      <span className="text-xs font-bold">واسطه‌گاه</span>
      <div className="card-chip h-6 w-8 rounded border border-[#b5b4aa]" />
      <div className="flex items-end justify-between text-[10px]">
        <span>•••• ۴۸۲۱</span>
        <strong className="text-lg italic">VISA</strong>
      </div>
    </div>
  );
}

function Pill({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`absolute z-10 hidden items-center gap-2 whitespace-nowrap rounded-full bg-white px-3 py-2 text-xs font-medium shadow-[0_10px_30px_rgb(0_0_0_/_12%)] md:inline-flex ${className}`}
    >
      <Toggle />
      {children}
    </span>
  );
}

function Phone() {
  return (
    <div className="w-52 rounded-[28px] border-[6px] border-[#171a1b] bg-[#fbfbfa] p-3 text-[#222626] shadow-xl">
      <p className="mt-3 text-xs font-bold">صبح بخیر، آریا</p>
      <div className="mt-2 rounded-lg bg-[#222] p-3 text-white">
        <small className="text-[8px] text-[#aaa]">موجودی کل</small>
        <p className="mt-1 text-lg font-bold">
          ۱۲٬۴۵۰٬۰۰۰ <small className="text-[8px] font-normal">تومان</small>
        </p>
        <div className="mt-2 flex gap-1.5 text-center text-[8px]">
          <span className="flex-1 rounded bg-[#ffb486] py-1.5 text-[#222]">
            انتقال
          </span>
          <span className="flex-1 rounded bg-white/15 py-1.5">دریافت</span>
        </div>
      </div>
      <p className="mb-1 mt-4 text-[10px] font-bold">تراکنش‌های اخیر</p>
      {transactions.slice(0, 3).map(([t, a]) => (
        <div
          key={t}
          className="flex justify-between border-b border-[#eee] py-2 text-[8px]"
        >
          <span>{t}</span>
          <b>{a}</b>
        </div>
      ))}
    </div>
  );
}

/* ---------- page ---------- */

export default function Home() {
  return (
    <main className="w-full overflow-hidden bg-[#ececec] text-[#151718]">
      {/* Hero */}
      <section
        id="home"
        className={`hero-background ${container} relative text-white`}
      >
        <header
          className={`flex h-[72px] items-center justify-between ${gutter}`}
        >
          <Logo />
          <nav
            className="hidden items-center gap-9 text-xs text-[#c4c6c6] md:flex"
            aria-label="ناوبری اصلی"
          >
            {nav.map(([t, h]) => (
              <a
                key={t}
                href={h}
                className="transition-colors hover:text-[#ffad7c]"
              >
                {t}
              </a>
            ))}
          </nav>
          <a
            href="#get-started"
            className="rounded-lg border border-white/35 px-4 py-2 text-xs transition hover:border-[#ffad7c]"
          >
            شروع کنید
          </a>
        </header>

        <div
          className={`relative flex flex-col items-center pb-16 pt-14 text-center md:min-h-[520px] ${gutter}`}
        >
          <h1 className="max-w-xl text-4xl font-medium leading-[1.5] tracking-tight md:text-5xl">
            ساختن آینده مالی قوی‌تر با بانکداری{" "}
            <span
              className="inline-flex h-8 w-16 translate-y-1 items-center rounded-full border border-white/40 bg-[#1b1b1b] px-1"
              aria-hidden
            >
              <i className="h-6 w-6 rounded-full bg-[#ffad7c]" />
            </span>{" "}
            هوشمند
          </h1>
          <div className="mt-8">
            <Button href="#get-started">افتتاح حساب رایگان</Button>
          </div>
          <p className="mt-16 max-w-xs text-xs leading-[2] text-[#b3b7b8]">
            با ابزارهای امن بانکی، تراکنش‌هایتان را ساده کنید و از رشد مالی‌تان
            حمایت کنید.
          </p>

          <BankCard className="mt-10 -rotate-6 md:absolute md:bottom-14 md:start-10 md:mt-0" />
          <div className="absolute bottom-10 end-10 hidden items-center gap-2 rounded-xl border border-white/10 bg-[#1f2324]/90 px-3 py-2 text-[10px] backdrop-blur md:flex">
            <span className="grid h-6 w-6 place-items-center rounded-full bg-[#b9efa8] text-[#192418]">
              ✓
            </span>
            <span className="flex flex-col">
              <b>پرداخت انجام شد</b>
              <small className="text-[#a9b5a3]">۲٬۴۵۰٬۰۰۰ تومان</small>
            </span>
          </div>
        </div>

        <div
          className={`flex items-center justify-between border-t border-white/15 py-6 ${gutter}`}
        >
          <div className="flex items-center gap-3 text-[11px] text-[#c4c6c6]">
            <Avatars />
            +۴۸۰ هزار نظر
          </div>
          <div className="text-end">
            <strong className="block text-xl">+۸۴ هزار</strong>
            <small className="text-[10px] text-[#a5a9aa]">
              دارنده کارت در سراسر جهان
            </small>
          </div>
        </div>
      </section>

      {/* About */}
      <section
        id="about"
        className={`${container} relative overflow-hidden bg-white py-20 ${gutter}`}
      >
        <span
          className="pointer-events-none absolute inset-x-0 top-40 text-center text-[clamp(120px,20vw,250px)] font-bold leading-none text-[#f3f3f2]"
          aria-hidden
        >
          واسطه‌گاه
        </span>
        <div className="relative">
          <Heading center>
            تعریفی تازه از
            <br />
            بانکداری دیجیتال
          </Heading>

          <div className="mt-12 grid items-end gap-8 md:grid-cols-[1fr_320px_1fr]">
            <div className="relative hidden h-72 md:block">
              <span className="absolute end-0 top-0 text-xs text-[#555]">
                تأسیس ۱۴۰۵
              </span>
              <Pill className="end-4 top-24">واقعی باش</Pill>
              <Pill className="-start-2 bottom-8">تکرار کن</Pill>
            </div>

            <div className="mx-auto w-full max-w-[320px] rounded-2xl bg-white p-2.5 shadow-[0_18px_45px_rgb(27_31_32_/_14%)]">
              <div className="mb-2 flex items-center justify-between rounded-full bg-[#222] px-3 py-2 text-xs text-white">
                <span className="flex items-center gap-2">
                  <Toggle />
                  قوی باش
                </span>
                <span aria-hidden>✕</span>
              </div>
              <div
                className="intro-photo-background h-64 rounded-xl"
                role="img"
                aria-label="دو نفر در حال کار با اپلیکیشن بانکی"
              />
              <p className="px-2 py-3 text-center text-xs text-[#444]">
                هدف ما ساده‌کردن مسیر مالی شماست.
              </p>
            </div>

            <div className="max-w-xs">
              <p className="mb-5 text-xs leading-[2.1] text-[#565a5a]">
                واسطه‌گاه بانکداری دیجیتال را دوباره تعریف می‌کند؛ سریع، شفاف و
                ساخته‌شده برای آدم‌هایی که با سرعت جهان حرکت می‌کنند.
              </p>
              <Button href="#features">بیشتر بدانید</Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section
        id="features"
        className={`${container} border-t border-[#f1f0ee] bg-white py-14 ${gutter}`}
      >
        <Heading>
          جایی که پول شما
          <br />
          با بانکداری هوشمند ملاقات می‌کند
        </Heading>
        <div className="mt-8 grid gap-6 border-t border-[#e7e6e3] pt-6 md:grid-cols-[220px_1fr]">
          <ul
            className="grid grid-cols-2 gap-1 md:flex md:flex-col"
            aria-label="خدمات واسطه‌گاه"
          >
            {tabs.map((t, i) => (
              <li key={t}>
                <a
                  href="#payments"
                  className={`block rounded px-3 py-3.5 text-xs transition-colors ${i === 2 ? "bg-[#1e2223] text-white" : "text-[#666b6b] hover:bg-[#f3f3f2]"}`}
                >
                  {t}
                </a>
              </li>
            ))}
          </ul>

          <div
            id="payments"
            className="rounded-2xl border border-[#e8e8e5] bg-[#fcfcfb] p-5"
          >
            <div className="grid gap-3 md:grid-cols-3">
              <div className="rounded-xl border border-[#ecece9] bg-white p-3 text-[10px]">
                <b className="mb-1 block">تراکنش‌های اخیر</b>
                {transactions.map(([t, a]) => (
                  <div
                    key={t}
                    className="flex justify-between border-b border-[#f0f0ee] py-2"
                  >
                    <span>{t}</span>
                    <b>{a}</b>
                  </div>
                ))}
              </div>
              <div
                className="intro-photo-background min-h-48 rounded-xl"
                role="img"
                aria-label="کاربر با کارت بانکی"
              />
              <div className="rounded-xl border border-[#ecece9] bg-white p-3 text-[10px]">
                <b>موجودی شما</b>
                <p className="mt-3 text-xl font-bold">
                  ۱۲٬۴۵۰٬۰۰۰{" "}
                  <small className="text-[9px] font-normal">تومان</small>
                </p>
                <div className="mt-4">
                  <Avatars size="h-6 w-6" />
                </div>
              </div>
            </div>

            <div className="mt-4 flex items-center gap-4 rounded-xl border border-[#f0dfd6] bg-[#fff0e8] px-5 py-6">
              <strong className="text-5xl leading-none text-[#ff9163]">
                ۳×
              </strong>
              <span className="text-sm leading-relaxed">
                سرعت بیشتر
                <br />
                در انتقال وجه
              </span>
            </div>

            <div className="mt-5 flex items-center justify-between gap-4">
              <p className="max-w-xs text-[10px] leading-[1.9] text-[#777b79]">
                هزینه‌ها را دنبال کنید و پیشنهادهای شخصی‌سازی‌شده بگیرید.
              </p>
              <Button href="#get-started" dark>
                افتتاح حساب
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section
        className={`benefits-background ${container} py-16 text-white ${gutter}`}
      >
        <Heading center light>
          چرا بانکداری با ما
          <br />
          حس بهتری دارد
        </Heading>

        <div className="mt-10 grid gap-3 md:grid-cols-3">
          {benefits.map((b) => (
            <article
              key={b.title}
              className={`${b.color} min-h-44 rounded-xl p-5 text-[#222526]`}
            >
              <h3 className="text-base font-bold">{b.title}</h3>
              <p className="mt-2 max-w-60 text-[11px] leading-[1.9] text-[#555a58]">
                {b.text}
              </p>
            </article>
          ))}
          <div
            className="intro-photo-background h-44 rounded-xl md:col-span-3"
            role="img"
            aria-label="کارت‌های بانکی"
          />
        </div>

        <div className="brand-panel-background mt-5 rounded-xl border border-white/[0.07] px-6 py-10 text-center">
          <h2 className="text-2xl leading-[1.5]">
            به قدرت رساندن برندهای مالی مدرن
          </h2>
          <div
            className="mx-auto mt-8 flex max-w-xl flex-wrap justify-center gap-3"
            aria-label="برخی از شرکای تجاری"
          >
            {partners.map((p, i) => (
              <span
                key={p}
                className={`${tilt[i]} grid h-10 min-w-24 place-items-center rounded-lg bg-white px-4 text-sm font-bold text-[#222]`}
              >
                {p}
              </span>
            ))}
          </div>
          <p className="mx-auto mt-8 max-w-sm text-[10px] leading-[1.9] text-[#969b9a]">
            با افتخار در کنار شرکت‌ها و برندهای معتبر، تجربه‌های مالی امن و روان
            می‌سازیم.
          </p>
        </div>
      </section>

      {/* Trust */}
      <section id="trust" className={`${container} bg-white py-14 ${gutter}`}>
        <Heading>
          اعتماد، رشد
          <br />و نوآوری مالی
        </Heading>

        <div className="mt-8 grid border-y border-[#e9e8e6] md:grid-cols-[1fr_1fr_0.8fr]">
          <div className="py-6 md:border-e md:border-[#e9e8e6] md:pe-6">
            <div className="flex items-center gap-2 text-[11px]">
              <Avatars size="h-6 w-6" /> ۱۲ هزار+
            </div>
            <h3 className="mb-3 mt-4 text-sm font-bold">قدرت مالی برای همه</h3>
            <div className="trust-card-art relative h-44 overflow-hidden rounded-xl">
              <BankCard className="absolute start-6 top-6 !h-24 !w-36 -rotate-12 !p-3" />
              <BankCard className="absolute bottom-3 end-6 !h-24 !w-36 rotate-12 !p-3" />
            </div>
          </div>

          <div className="grid place-items-center bg-[#fbfbfa] py-6">
            <Phone />
          </div>

          <dl className="flex flex-col justify-center md:ps-6">
            {stats.map(([v, l]) => (
              <div
                key={l}
                className="border-b border-[#e8e8e5] py-4 last:border-0"
              >
                <dt className="text-4xl font-semibold tracking-tight">{v}</dt>
                <dd className="mt-1 text-[11px] text-[#777c7b]">{l}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-6 flex flex-col items-center gap-4 text-center">
          <p className="max-w-md text-[11px] leading-[1.9] text-[#858a88]">
            ما به مقیاس چشمگیر و اعتمادی که در میان کاربران سراسر جهان ساخته‌ایم
            افتخار می‌کنیم.
          </p>
          <Button href="#features">مشاهده امکانات</Button>
        </div>
      </section>

      {/* Testimonials */}
      <section
        id="testimonials"
        className={`${container} bg-white py-14 ${gutter}`}
      >
        <Heading center>
          مورد اعتماد هزاران
          <br />
          مشتری راضی
        </Heading>
        <TestimonialCarousel />
      </section>

      {/* Footer */}
      <footer
        id="get-started"
        className={`${container} bg-[#090b0c] text-[#e5e6e4] ${gutter}`}
      >
        <div className="grid gap-8 py-12 sm:grid-cols-2 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-3 max-w-60 text-[11px] leading-[2] text-[#9b9f9e]">
              نخستین خدمات مالی سرتاسری و تحلیلی، طراحی‌شده برای کار با شرکت‌ها
              در هر اندازه.
            </p>
            <div className="mt-4 flex gap-2">
              {[
                ["ig", "اینستاگرام"],
                ["tg", "تلگرام"],
                ["in", "لینکدین"],
              ].map(([s, l]) => (
                <a
                  key={s}
                  href="#home"
                  aria-label={l}
                  className="grid h-7 w-7 place-items-center rounded-md border border-white/20 text-[9px] hover:border-[#ffad7c] hover:text-[#ffad7c]"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>
          {footer.map(([title, links]) => (
            <div key={title} className="flex flex-col gap-3">
              <strong className="text-xs text-white">{title}</strong>
              {links.map((l) => (
                <a
                  key={l}
                  href="#home"
                  className="text-[11px] text-[#a2a6a5] transition-colors hover:text-[#ffad7c]"
                >
                  {l}
                </a>
              ))}
            </div>
          ))}
        </div>

        <div className="flex flex-col justify-between gap-4 border-t border-white/10 py-6 md:flex-row md:items-end">
          <p className="text-[clamp(44px,8vw,96px)] font-semibold leading-none text-white">
            واسطه‌گاه<span className="text-[#ffad7c]">.</span>
          </p>
          <p className="text-[10px] text-[#a2a6a5]">
            © ۱۴۰۵ واسطه‌گاه. تمامی حقوق محفوظ است.
          </p>
        </div>
      </footer>
    </main>
  );
}
