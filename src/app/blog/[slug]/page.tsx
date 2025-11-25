import { Metadata } from 'next'

type Props = {
  params: { slug: string }
}

export function generateMetadata({ params }: Props): Metadata {
  return { title: `Blog — ${params.slug}` }
}

export default function Page({ params }: Props) {
  return (
    <main>
      <h1>Blog post: {params.slug}</h1>
      <p>This is a placeholder page to satisfy route type checking.</p>
    </main>
  )
}
