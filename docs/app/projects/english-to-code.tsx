'use client'

import Image from 'next/image'
import { useState } from 'react'

export function EnglishToCodeProject() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="text-sm">
      <div className="flex items-baseline gap-2">
        <button
          type="button"
          className="font-medium underline decoration-neutral-400 underline-offset-2 transition-all hover:text-neutral-600 dark:decoration-neutral-600 dark:hover:text-neutral-300"
          aria-expanded={isOpen}
          aria-controls="english-to-code-poster"
          onClick={() => setIsOpen((open) => !open)}
        >
          english-to-code in prairielearn
        </button>
        <a
          href="https://github.com/emma-zhong/pl-ucb-cs194"
          className="text-neutral-600 underline decoration-neutral-400 underline-offset-2 transition-all hover:text-neutral-900 dark:text-neutral-400 dark:decoration-neutral-600 dark:hover:text-neutral-100"
        >
          github
        </a>
      </div>
      <p className="mt-1 text-neutral-600 dark:text-neutral-400">
        a prairielearn element that uses an llm to turn english analysis plans into editable sql, pandas, or polars code - conducted a user study comparing the english-to-sql workflow with writing sql directly
      </p>

      {isOpen && (
        <div id="english-to-code-poster" className="mt-4">
          <Image
            src="/eng2code-poster.png"
            alt="English to Code research poster"
            width={1800}
            height={1350}
            className="h-auto w-full"
          />
        </div>
      )}
    </div>
  )
}
