import { useEffect } from "react";
import { Link } from "react-router-dom";

const ERAS = [
  { era: "Before writing · over 2,000 years ago", title: "Where Japanese comes from",
    text: "Japanese belongs to the Japonic language family, together with the Ryukyuan languages of Okinawa and nearby islands. Many scholars link its ancestors to the farming people of the Yayoi period, but its exact origin is still debated. Links to Korean or other languages have been proposed, but none are proven." },
  { era: "About the 4th to 5th century", title: "Chinese writing arrives",
    text: "Japanese had no writing system of its own. Chinese characters came from the Asian mainland, traditionally through Korea. Japan began using them, and thousands of Chinese words entered the language. This is why many kanji have two kinds of readings: Japanese (kun'yomi) and Chinese-based (on'yomi)." },
  { era: "Nara period · 710 to 794", title: "Old Japanese",
    text: "The first great books appeared: the Kojiki (712) and the Nihon Shoki (720), then the poetry collection Man'yōshū (compiled around 759). To write Japanese sounds, scribes used kanji for their sound only, a method called man'yōgana." },
  { era: "Heian period · 794 to 1185", title: "Kana are born",
    text: "Man'yōgana were simplified into hiragana, and parts of kanji became katakana. Hiragana was used widely by court women, who wrote some of the greatest works of Japanese literature, such as The Tale of Genji by Murasaki Shikibu and The Pillow Book by Sei Shōnagon." },
  { era: "Kamakura to Muromachi · 1185 to 1600", title: "Middle Japanese",
    text: "Warrior culture brought new stories such as The Tale of the Heike, and the spoken language kept changing in sounds and grammar. In the 1500s, Portuguese missionaries wrote down how Japanese was spoken, and in 1603 they published a Japanese-Portuguese dictionary that shows the language of that time." },
  { era: "Edo period · 1603 to 1868", title: "Peace, schools and city speech",
    text: "More than two centuries of peace spread reading and writing through temple schools and a booming print culture. Edo (now Tokyo) grew into a huge city with its own speech. Bashō made haiku famous, kabuki and woodblock books flourished, and Dutch trade brought a few new words." },
  { era: "Meiji period · 1868 to 1912", title: "A national standard language",
    text: "Japan modernised quickly. Writers pushed to write the way people speak (genbun itchi), and schools taught a standard Japanese based on Tokyo speech. To translate Western ideas, thousands of new words were created from kanji, many of which later passed into Chinese and Korean too." },
  { era: "After 1945", title: "Modern Japanese",
    text: "Reforms simplified spelling and limited the kanji used in daily life. Today the official list of everyday kanji, the Jōyō kanji, has 2,136 characters. English-origin loanwords, written in katakana, are now everywhere in daily speech." },
  { era: "Today", title: "One language, many voices",
    text: "More than 120 million people speak Japanese, mostly in Japan. It is written with three scripts at once: kanji, hiragana and katakana. Regional dialects such as Kansai-ben and Tohoku speech remain strong. The Ryukyuan languages and Ainu, an unrelated language of Hokkaido, are endangered." },
];

export default function LearnJlpt() {
  useEffect(() => {
    window.scrollTo(0, 0);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
      { threshold: 0.15 }
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <main className="hist-page">
      <header className="hist-hero">
        <p className="hist-kanji" aria-hidden="true">日本語</p>
        <h1>The story of the Japanese language</h1>
        <p>Where it came from, how it was written, and how it became the language of today.</p>
      </header>

      <section className="hist-timeline">
        {ERAS.map((e) => (
          <article className="hist-item reveal" key={e.title}>
            <span className="hist-era">{e.era}</span>
            <h2>{e.title}</h2>
            <p>{e.text}</p>
          </article>
        ))}
      </section>

      <footer className="hist-bottom reveal">
        <h2>はじめましょう</h2>
        <p>Ready to start your own chapter in this story?</p>
        <div className="hist-buttons">
          <Link className="btn btn-primary" to="/signup/student">Sign up</Link>
          <Link className="btn btn-light" to="/login">Log in</Link>
        </div>
      </footer>
    </main>
  );
}