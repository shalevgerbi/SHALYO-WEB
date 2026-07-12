import Head from 'next/head'
import Layout from '../src/components/Layout'
import Tracks from '../src/components/Tracks'
import Bio from '../src/components/Bio'
import Gigs from '../src/components/Gigs'
import Videos from '../src/components/Videos'
import Social from '../src/components/Social'

export default function Home(){
  return (
    <Layout>
      <Head>
        <title>SHALYO — Psytrance Artist</title>
        <meta name="description" content="SHALYO — psytrance producer and DJ" />
      </Head>

      <main className="container">
        <Tracks />
        <Bio />
        {/* <Gigs /> */}
        <Videos />
        <Social />
      </main>
    </Layout>
  )
}
