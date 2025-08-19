import Head from 'next/head';
import Layout, { siteTitle } from '../components/layout';
import utilStyles from '../styles/utils.module.css';
 
export default function Home() {
  return (
    <Layout home>
      <Head>
        <title>{siteTitle}</title>
      </Head>
      <section className={utilStyles.headingMd}>
        <p>My name is Glenn Peña, and I'm currently a third-year IT student. As an IT student, one of my hobbies is playing computer games and exploring different coding languages. I also read comics and really enjoy watching dance videos. My favorite genre of music is K-pop, and I love listening to and watching it. My favorite foods are mostly anything fried, as I don't really like vegetables that much. Five years from now, I see myself as a person who has conquered all the challenges I've faced and reached my goals in life, but I won't stop learning and aiming for what I want in life.</p>
        <p>
          (This is a sample website - you’ll be building a site like this on{' '}
          <a href="https://nextjs.org/learn">our Next.js tutorial</a>.)
        </p>
      </section>
    </Layout>
  );
}