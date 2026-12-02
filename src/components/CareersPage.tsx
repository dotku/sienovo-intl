import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { careerJobs, categories, applyMailto, CAREERS_EMAIL, type Locale } from "@/lib/careers-jobs";

const COPY = {
  en: {
    eyebrow: "Careers",
    title: "Senior technology roles in China",
    intro: (n: number) =>
      `${n} open senior positions across large models, embodied AI, AI infrastructure and compute, telecom AI, search and recommendation, AI engineering and cloud. Engineers and architects with overseas study or work experience are especially welcome.`,
    sendResume: "Send your résumé",
    noFit: "No exact match? Send your résumé anyway and tell us the area you want to work in.",
    experience: "Experience",
    location: "Location",
    salary: "Salary",
    salaryNote: "Salary figures are market reference ranges for the level, not confirmed offers.",
    duties: "Responsibilities",
    requirements: "Requirements",
    pluses: "Nice to have",
    apply: "Apply for this role",
    roles: (n: number) => `${n} ${n === 1 ? "role" : "roles"}`,
  },
  zh: {
    eyebrow: "招贤纳士",
    title: "资深科技岗位（工作地：中国）",
    intro: (n: number) =>
      `共 ${n} 个资深岗位，方向包括大模型与算法、具身智能、AI 基础设施与算力、通信 AI、搜索广告与推荐、AI 工程与评测、云计算。欢迎有海外学习或工作经历的工程师和架构师投递。`,
    sendResume: "投递简历",
    noFit: "没有完全匹配的岗位？也欢迎直接投递简历，并说明意向方向。",
    experience: "经验要求",
    location: "工作地点",
    salary: "薪资",
    salaryNote: "薪资为该级别的市场参考范围，并非确定的录用薪资。",
    duties: "岗位职责",
    requirements: "任职要求",
    pluses: "加分项",
    apply: "应聘该岗位",
    roles: (n: number) => `${n} 个岗位`,
  },
};

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-1.5 text-sm text-gray-600 leading-relaxed">
      {items.map((x) => (
        <li key={x} className="flex gap-2">
          <span className="text-accent shrink-0" aria-hidden>▪</span>
          <span>{x}</span>
        </li>
      ))}
    </ul>
  );
}

export default function CareersPage({ locale }: { locale: Locale }) {
  const t = COPY[locale];
  return (
    <>
      <Header />
      <main>
        <section className="bg-gray-900 text-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
            <p className="text-accent font-semibold text-sm uppercase tracking-wider mb-4">{t.eyebrow}</p>
            <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-6">{t.title}</h1>
            <p className="text-lg text-gray-300 leading-relaxed max-w-3xl">{t.intro(careerJobs.length)}</p>
            <a
              href={applyMailto(locale)}
              className="inline-block mt-8 bg-accent hover:bg-red-700 text-white px-8 py-3 rounded font-medium transition-colors"
            >
              {t.sendResume}
            </a>
            <p className="mt-4 text-sm text-gray-400">{CAREERS_EMAIL}</p>
          </div>
        </section>

        <section className="py-14 bg-gray-50">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="text-sm text-gray-500 mb-10">{t.salaryNote}</p>
            {categories.map((cat) => {
              const jobs = careerJobs.filter((j) => j.category === cat.id);
              if (jobs.length === 0) return null;
              return (
                <div key={cat.id} className="mb-12">
                  <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-4">
                    {cat.name[locale]}
                    <span className="ml-3 text-sm font-normal text-gray-500">{t.roles(jobs.length)}</span>
                  </h2>
                  <div className="space-y-3">
                    {jobs.map((job) => (
                      <details
                        key={job.slug}
                        id={job.slug}
                        className="group bg-white rounded-lg border border-gray-200 open:border-accent/40 open:shadow-md"
                      >
                        <summary className="cursor-pointer list-none px-5 py-4 sm:px-6 flex items-start justify-between gap-4 [&::-webkit-details-marker]:hidden">
                          <span className="min-w-0">
                            <span className="block text-base sm:text-lg font-semibold text-gray-900">
                              {job.title[locale]}
                            </span>
                            <span className="mt-1 block text-sm text-gray-500">
                              {job.location[locale]} · {job.experience[locale]} · {job.salary[locale]}
                            </span>
                          </span>
                          <span className="text-accent text-xl leading-none mt-1 transition-transform group-open:rotate-45" aria-hidden>
                            +
                          </span>
                        </summary>
                        <div className="px-5 pb-6 sm:px-6 border-t border-gray-100 pt-5 space-y-5">
                          <p className="text-sm text-gray-700 leading-relaxed">{job.summary[locale]}</p>
                          <div>
                            <h3 className="text-sm font-semibold text-gray-900 mb-2">{t.duties}</h3>
                            <Bullets items={job.duties[locale]} />
                          </div>
                          <div>
                            <h3 className="text-sm font-semibold text-gray-900 mb-2">{t.requirements}</h3>
                            <Bullets items={job.requirements[locale]} />
                          </div>
                          {job.pluses && (
                            <div>
                              <h3 className="text-sm font-semibold text-gray-900 mb-2">{t.pluses}</h3>
                              <Bullets items={job.pluses[locale]} />
                            </div>
                          )}
                          <a
                            href={applyMailto(locale, job)}
                            className="inline-block bg-gray-900 hover:bg-accent text-white px-6 py-2.5 rounded text-sm font-medium transition-colors"
                          >
                            {t.apply}
                          </a>
                        </div>
                      </details>
                    ))}
                  </div>
                </div>
              );
            })}
            <p className="text-sm text-gray-600">
              {t.noFit}{" "}
              <a href={applyMailto(locale)} className="text-accent underline">
                {CAREERS_EMAIL}
              </a>
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
