import Head from 'next/head'
import Layout from '../src/components/Layout'
import FeaturedRelease from '../src/components/FeaturedRelease'
import Live from '../src/components/Live'
import Tracks from '../src/components/Tracks'
import Bio from '../src/components/Bio'
import Videos from '../src/components/Videos'
import Social from '../src/components/Social'

const title = 'SHALYO - Psytrance Artist'
const description = 'SHALYO is the psytrance project of Shalev Gerbi. New single Melting Point out January 22, 2027 - listen now on Bandcamp. Live set January 15, 2027. Listen, follow and book SHALYO.'
const url = 'https://shalyo.com'
const image = 'https://shalyo.com/assets/melting-point-cover.jpg'

export default function Home() {
  return (
    <Layout>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={url} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="SHALYO" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={image} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content={image} />
        <meta name="theme-color" content="#0b0714" />
      </Head>
      <FeaturedRelease />
      <Live />
      <Tracks />
      <Bio />
      <Videos />
      <Social />
    </Layout>
  )
}
