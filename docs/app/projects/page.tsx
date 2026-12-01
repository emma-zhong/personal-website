import { GithubActivitySection } from '../misc/github-activity'
import { EnglishToCodeProject } from './english-to-code'
import { PensiveSlipDayCounter } from './pensive-counter'
import { InstagramUnsaveScript } from './unsave-script'

export default function ProjectsPage() {
  return (
    <section>
      <h1 className="font-semibold text-2xl mb-8 tracking-tighter">
        projects
      </h1>
      <div className="space-y-10">
        <GithubActivitySection />
        <InstagramUnsaveScript />
        <EnglishToCodeProject />
        <div className="text-sm">
          <div className="flex items-baseline gap-2">
            <span className="font-medium">personal website</span>
            <a
              href="https://github.com/emma-zhong/personal-website"
              className="text-neutral-600 underline decoration-neutral-400 underline-offset-2 transition-all hover:text-neutral-900 dark:text-neutral-400 dark:decoration-neutral-600 dark:hover:text-neutral-100"
            >
              github
            </a>
          </div>
          <p className="mt-1 text-neutral-600 dark:text-neutral-400">
            this site, built with next.js and tailwind css to share my work, courses, and interests
          </p>
        </div>
        <PensiveSlipDayCounter />
      </div>
    </section>
  )
}
