import { BlogPosts } from 'app/components/posts'
import { SignatureName } from 'app/components/signature-name'
import Image from 'next/image'

export default function Page() {
  return (
    <section className="home-hero">
      <div className="min-w-0">
        <SignatureName />
        <p className="mb-4">
          {`i'm a third year at uc berkeley studying data science and minoring in music.
          my interests are in ai for cs education and data engineering.`}
        </p>
      </div>
      <Image
        src="/emma-zhong.jpg"
        alt="Portrait of Emma Zhong"
        className="home-portrait"
        width={800}
        height={800}
        sizes="(min-width: 768px) 240px, 288px"
        priority
      />
      {/* <div className="my-8">
        <BlogPosts />
      </div> */}
    </section>
  )
}
