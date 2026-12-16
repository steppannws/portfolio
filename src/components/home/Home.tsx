import { Header } from './Header';
import { Hero } from './Hero';
import { Products } from './Products';
import { Interactive } from './Interactive';
import { ClientWork } from './ClientWork';
import { About } from './About';
import { Contact, Footer } from './Contact';
import styles from './Home.module.css';

export function Home() {
  return (
    <div id="top" className={styles.shell}>
      <Header />
      <main>
        <Hero />
        <Products />
        <Interactive />
        <ClientWork />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
