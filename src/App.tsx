import React, { useMemo, useState } from "react";

type Lang = "en" | "zh";

export default function App() {
  const [lang, setLang] = useState<Lang>("zh");

  const t = useMemo(() => {
    const zh = {
      nav: { services: "服务", cases: "案例", process: "流程", pricing: "定价", about: "关于我们", contact: "联系" },
      hero: {
        kicker: "耀懿未来 · Yaoyi Future",
        title: "让中小企业快速用上 AI",
        subtitle: "AI 咨询与智能化落地：更快、更省、更可量化。",
        cta1: "获取免费诊断",
        cta2: "下载项目简介"
      },
      trust: { line: "我们帮助中小企业在 4–8 周内完成 AI 落地，平均节省 30%–60% 人力成本。" },
      services: {
        title: "核心服务",
        items: [
          { h: "AI 策略与诊断", p: "识别 3–5 个高 ROI 场景，给出 90 天落地路线图。" },
          { h: "AI 工具与流程自动化", p: "搭建文案生成、客服回复、报表自动化等工作流。" },
          { h: "企业培训与知识助手", p: "定制企业知识库 + 私有化智能助手，提升团队效率。" }
        ]
      },
      cases: {
        title: "精选案例",
        cards: [
          { h: "跨境电商品牌", p: "部署内容生成与多语客服，周工作量减少 55%。" },
          { h: "创意设计工作室", p: "AI 辅助提案与报价分析，成交率提升 18%。" },
          { h: "本地生活服务商", p: "搭建私域营销助手，线索转化时间缩短 40%。" }
        ]
      },
      process: {
        title: "交付流程",
        steps: [
          { h: "01 需求洞察", p: "30 分钟访谈 + 数据初诊，界定目标指标。" },
          { h: "02 方案设计", p: "出具落地蓝图与人效/成本预估。" },
          { h: "03 小步快跑", p: "4–8 周迭代上线 PoC/最小可用方案。" },
          { h: "04 度量与扩展", p: "以数据度量 ROI，并扩展到更多场景。" }
        ]
      },
      pricing: {
        title: "定价方案",
        note: "支持一次性项目制 / 按月订阅，均提供里程碑与效果复盘。",
        plans: [
          { name: "入门包", price: "¥9,800", tag: "推荐给首次尝试", list: ["AI 场景诊断", "落地路线图", "半天培训"] },
          { name: "成长包", price: "¥19,800", tag: "最受欢迎", list: ["2 个自动化工作流", "企业知识助手(轻量)", "指标看板与复盘"] },
          { name: "企业包", price: "¥49,800+", tag: "定制", list: ["专属顾问", "数据对接与私有化", "按成果付费选项"] }
        ]
      },
      about: {
        title: "关于我们",
        body: "Yaoyi Future 专注中小企业 AI 转型，由 NYU Tandon 技术管理背景与企业顾问组成团队。方法论：轻咨询 + 快速落地 + 可量化收益。"
      },
      contact: {
        title: "联系与预约",
        desc: "留下联系方式，获取 30 分钟免费 AI 诊断与可行性建议。",
        name: "您的称呼",
        email: "邮箱",
        msg: "您的需求 / 行业 / 目标",
        submit: "发送预约",
        alt: "或直接联系：",
        mail: "chengyao.jiang0628@outlook.com",
        wechat: "微信：917110945"
      },
      footer: {
        line: "© 2025 Yaoyi Future. All rights reserved.",
        legal: "本网站不收集敏感个人健康/隐私数据，提交信息仅用于联系与方案评估。"
      }
    };

    const en = {
      nav: { services: "Services", cases: "Case Studies", process: "Process", pricing: "Pricing", about: "About", contact: "Contact" },
      hero: {
        kicker: "Yaoyi Future",
        title: "AI Consulting for SMEs — Fast. Affordable. Measurable.",
        subtitle: "We ship production-ready AI workflows in 4–8 weeks and track ROI with data.",
        cta1: "Book Free Assessment",
        cta2: "Download One‑Pager"
      },
      trust: { line: "On average, our clients save 30%–60% of manual hours after AI workflow deployment." },
      services: {
        title: "What We Do",
        items: [
          { h: "AI Strategy & Diagnosis", p: "Identify 3–5 high‑ROI use cases and a 90‑day roadmap." },
          { h: "AI Tools & Automation", p: "Content generation, customer replies, reporting pipelines, and more." },
          { h: "Training & Knowledge Assistant", p: "Private knowledge base + internal AI assistant for your team." }
        ]
      },
      cases: {
        title: "Case Studies",
        cards: [
          { h: "Cross‑border E‑commerce", p: "Multilingual CX + content pipelines saved 55% weekly hours." },
          { h: "Creative Studio", p: "AI‑assisted proposals improved win‑rate by 18%." },
          { h: "Local Services Brand", p: "Private AI for social leads cut conversion time by 40%." }
        ]
      },
      process: {
        title: "How We Work",
        steps: [
          { h: "01 Discovery", p: "30‑min interview + baseline metrics." },
          { h: "02 Solution", p: "Blueprint with ROI & cost estimates." },
          { h: "03 Build", p: "PoC to production in 4–8 weeks." },
          { h: "04 Scale", p: "Measure ROI and expand to more use cases." }
        ]
      },
      pricing: {
        title: "Pricing",
        note: "Project‑based or monthly subscription. Milestones and ROI reviews included.",
        plans: [
          { name: "Starter", price: "¥9,800", tag: "First‑time", list: ["Use‑case diagnosis", "Roadmap", "Half‑day training"] },
          { name: "Growth", price: "¥19,800", tag: "Most Popular", list: ["2 automation workflows", "Light knowledge assistant", "KPI dashboard & review"] },
          { name: "Enterprise", price: "¥49,800+", tag: "Custom", list: ["Dedicated consultant", "Data integration / privacy", "Outcome‑based options"] }
        ]
      },
      about: {
        title: "About Yaoyi Future",
        body: "We help SMEs adopt AI with a lean approach: light consulting, fast delivery, measurable ROI. Founded by a team with NYU Tandon tech‑management background and industry consultants."
      },
      contact: {
        title: "Contact & Booking",
        desc: "Leave your info to get a 30‑min free assessment and feasibility suggestions.",
        name: "Your name",
        email: "Email",
        msg: "Your needs / industry / goals",
        submit: "Send Request",
        alt: "Or reach us at:",
        mail: "chengyao.jiang0628@outlook.com",
        wechat: "WeChat: 917110945"
      },
      footer: {
        line: "© 2025 Yaoyi Future. All rights reserved.",
        legal: "We only use your submission for contact and proposal evaluation. No sensitive data collected."
      }
    };

    return lang === "zh" ? zh : en;
  }, [lang]);

  const Section = ({ id, children }: { id?: string; children: React.ReactNode }) => (
    <section id={id} className="w-full max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-20">{children}</section>
  );

  const NavLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
    <a href={href} className="text-slate-100/90 hover:text-white transition-colors px-3 py-2">
      {children}
    </a>
  );

  return (
    <div className="min-h-screen bg-[#F9FAFB] text-slate-800">
      {/* Top Bar / Hero Background */}
      <div className="bg-[#2E3A59] text-white">
        <header className="max-w-6xl mx-auto flex items-center justify-between px-5 sm:px-8 py-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#00A6ED] to-[#2E3A59]" />
            <span className="font-semibold tracking-wide">Yaoyi Future</span>
          </div>
          <nav className="hidden md:flex items-center">
            <NavLink href="#services">{t.nav.services}</NavLink>
            <NavLink href="#cases">{t.nav.cases}</NavLink>
            <NavLink href="#process">{t.nav.process}</NavLink>
            <NavLink href="#pricing">{t.nav.pricing}</NavLink>
            <NavLink href="#about">{t.nav.about}</NavLink>
            <NavLink href="#contact">{t.nav.contact}</NavLink>
          </nav>
          <div className="flex items-center gap-3">
            <button onClick={() => setLang(lang === "zh" ? "en" : "zh")} className="text-xs sm:text-sm px-3 py-1 rounded-full bg:white/10 bg-white/10 hover:bg-white/20 transition">
              {lang === "zh" ? "EN" : "中文"}
            </button>
            <a href="#contact" className="hidden sm:inline-block text-xs sm:text-sm px-3 py-1 rounded-full bg-[#00A6ED] hover:bg-[#0498d9] transition">{t.hero.cta1}</a>
          </div>
        </header>

        {/* Hero */}
        <Section>
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <p className="uppercase tracking-wider text-white/70 text-xs sm:text-sm mb-3">{t.hero.kicker}</p>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight mb-4">{t.hero.title}</h1>
              <p className="text-white/85 mb-6 max-w-xl">{t.hero.subtitle}</p>
              <div className="flex flex-wrap gap-3">
                <a href="#contact" className="px-5 py-3 rounded-xl bg-[#00A6ED] hover:bg-[#0498d9] font-medium">{t.hero.cta1}</a>
                <a href="#about" className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20">{t.hero.cta2}</a>
              </div>
              <p className="text-white/70 text-sm mt-6">{t.trust.line}</p>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] rounded-3xl bg-gradient-to-br from-white/10 to-white/5 ring-1 ring-white/10 backdrop-blur-sm p-6 flex items-center justify-center">
                <div className="grid grid-cols-3 gap-3 w-full">
                  {[...Array(9)].map((_, i) => (
                    <div key={i} className="h-16 rounded-xl bg-white/10 ring-1 ring-white/10" />
                  ))}
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 hidden sm:block">
                <div className="px-4 py-2 rounded-xl bg-[#00A6ED] text-white text-xs shadow-lg">ROI ↑ 30%–60%</div>
              </div>
            </div>
          </div>
        </Section>
      </div>

      {/* Services */}
      <Section id="services">
        <h2 className="text-2xl sm:text-3xl font-semibold mb-6">{t.services.title}</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {t.services.items.map((it, idx) => (
            <div key={idx} className="rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 p-6 hover:shadow-md transition">
              <div className="w-10 h-10 rounded-lg bg-[#00A6ED]/10 flex items-center justify-center mb-3">
                <div className="w-3 h-3 rounded-full bg-[#00A6ED]" />
              </div>
              <h3 className="font-medium mb-2">{it.h}</h3>
              <p className="text-slate-600 text-sm">{it.p}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Cases */}
      <Section id="cases">
        <h2 className="text-2xl sm:text-3xl font-semibold mb-6">{t.cases.title}</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {t.cases.cards.map((c, idx) => (
            <div key={idx} className="rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 p-6 hover:shadow-md transition">
              <h3 className="font-medium mb-2">{c.h}</h3>
              <p className="text-slate-600 text-sm">{c.p}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Process */}
      <Section id="process">
        <h2 className="text-2xl sm:text-3xl font-semibold mb-6">{t.process.title}</h2>
        <ol className="grid md:grid-cols-4 gap-6 list-none">
          {t.process.steps.map((s, idx) => (
            <li key={idx} className="rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 p-6">
              <div className="text-[#00A6ED] font-semibold mb-1">{s.h}</div>
              <div className="text-slate-600 text-sm">{s.p}</div>
            </li>
          ))}
        </ol>
      </Section>

      {/* Pricing */}
      <Section id="pricing">
        <h2 className="text-2xl sm:text-3xl font-semibold mb-2">{t.pricing.title}</h2>
        <p className="text-slate-600 text-sm mb-6">{t.pricing.note}</p>
        <div className="grid md:grid-cols-3 gap-6">
          {t.pricing.plans.map((p, idx) => (
            <div key={idx} className={`rounded-2xl bg-white shadow-sm ring-1 p-6 transition ${idx===1?"ring-[#00A6ED]":"ring-slate-200"}`}>
              <div className="flex items-baseline justify-between">
                <h3 className="font-semibold">{p.name}</h3>
                <span className={`text-xs px-2 py-1 rounded-full ${idx===1?"bg-[#00A6ED]/10 text-[#00A6ED]":"bg-slate-100 text-slate-600"}`}>{p.tag}</span>
              </div>
              <div className="text-3xl font-semibold mt-2 mb-4">{p.price}</div>
              <ul className="text-slate-600 text-sm space-y-2 mb-4">
                {p.list.map((li, i) => (<li key={i} className="flex items-start gap-2"><span className="mt-1 w-1.5 h-1.5 rounded-full bg-[#00A6ED]" />{li}</li>))}
              </ul>
              <a href="#contact" className={`inline-block w-full text-center rounded-xl px-4 py-2 ${idx===1?"bg-[#00A6ED] text-white hover:bg-[#0498d9]":"bg-slate-100 hover:bg-slate-200"}`}>{t.hero.cta1}</a>
            </div>
          ))}
        </div>
      </Section>

      {/* About */}
      <Section id="about">
        <h2 className="text-2xl sm:text-3xl font-semibold mb-4">{t.about.title}</h2>
        <p className="text-slate-700 max-w-3xl">{t.about.body}</p>
      </Section>

      {/* Contact */}
      <Section id="contact">
        <div className="grid md:grid-cols-2 gap-8 items-start">
          <div>
            <h2 className="text-2xl sm:text-3xl font-semibold mb-3">{t.contact.title}</h2>
            <p className="text-slate-600 mb-6">{t.contact.desc}</p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const fd = new FormData(e.currentTarget as HTMLFormElement);
                const name = fd.get("name");
                const email = fd.get("email");
                const msg = fd.get("msg");
                const subject = encodeURIComponent(`Yaoyi Future Inquiry — ${name}`);
                const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${msg}`);
                window.location.href = `mailto:${t.contact.mail}?subject=${subject}&body=${body}`;
              }}
              className="space-y-4"
            >
              <input name="name" required placeholder={t.contact.name} className="w-full rounded-xl border border-slate-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#00A6ED]" />
              <input name="email" required type="email" placeholder={t.contact.email} className="w-full rounded-xl border border-slate-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#00A6ED]" />
              <textarea name="msg" rows={5} placeholder={t.contact.msg} className="w-full rounded-xl border border-slate-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#00A6ED]"></textarea>
              <button className="rounded-xl bg-[#00A6ED] text-white px-5 py-3 hover:bg-[#0498d9]">{t.contact.submit}</button>
            </form>
          </div>
          <div className="rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 p-6">
            <h3 className="font-medium mb-2">{t.contact.alt}</h3>
            <p className="text-sm text-slate-700 mb-2">{t.contact.mail}</p>
            <p className="text-sm text-slate-700">{t.contact.wechat}</p>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-slate-50 p-4">
                <div className="text-xs text-slate-500 mb-1">SLA</div>
                <div className="text-sm">工作日 24 小时内回应 / Reply within 24h</div>
              </div>
              <div className="rounded-xl bg-slate-50 p-4">
                <div className="text-xs text-slate-500 mb-1">Privacy</div>
                <div className="text-sm">仅用于联系与评估 / Contact & proposal only</div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-10">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#00A6ED] to-[#2E3A59]" />
              <div>
                <div className="font-semibold">Yaoyi Future</div>
                <div className="text-xs text-slate-500">{t.footer.legal}</div>
              </div>
            </div>
            <div className="text-sm text-slate-500">{t.footer.line}</div>
          </div>
        </div>
      </footer>
    </div>
  );
}