import { useEffect, useRef, useState } from "react";
import Hero from "./sections/Hero/Hero";
import SaveTheDate from "./sections/SaveTheDate/SaveTheDate";
import Venue from "./sections/Venue/Venue";
import Dua from "./sections/Dua/Dua";
import Gratitude from "./sections/Gratitude/Gratitude";

function App() {
  const [opened, setOpened] = useState(false);
  const saveDateRef = useRef(null);

  useEffect(() => {
    if (!opened) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [opened]);

  const handleOpen = () => {
    setOpened(true);

    setTimeout(() => {
      saveDateRef.current?.scrollIntoView({
        behavior: "smooth",
      });
    }, 300);
  };

  return (
    <>
      <Hero onOpen={handleOpen} opened={opened} />

      <SaveTheDate ref={saveDateRef} />

      <Venue />

      <Dua />

      <Gratitude />
    </>
  );
}

export default App;
