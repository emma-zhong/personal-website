import { BlogPosts } from 'app/components/posts'
import { SignatureName } from 'app/components/signature-name'

export default function Page() {
  return (
    <section>
      <SignatureName />
      <p className="mb-4">
        {`i'm a third year at uc berkeley studying data science and minoring in music. 
        my interests are in ai for cs education and data engineering.`}
      </p>
      {/* <div className="my-8">
        <BlogPosts />
      </div> */}
    </section>
  )
}
