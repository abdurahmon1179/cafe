import { Book, Hero, News, Opportunity, Popular } from "../modules";

export default function Home() {
  return (
    <>
      <Hero />
      <Popular />
      <Book/>
      <Opportunity/>
      <News/>
    </>
  )
}
