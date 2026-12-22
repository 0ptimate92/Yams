import styles from '../styles/Home.module.css';
import Dice from './Dice';
import { useState } from 'react';

function Home() {

  const [dice, setDice] = useState([]);
  const [btn, setBtn] = useState(true);
  

  const arrayDice = [];
  const handleClick = () => {
    for(let i=0; i<5; i++) {
      const j = Math.floor(Math.random()*6)+1;
      arrayDice.push(<Dice key={i} number={j} alt={`${j}.png`} onClick={() => { relaunchDie(i); handleCount()}}/>)
    };
    setDice(arrayDice);
    setBtn(false);
  }

  const relaunchDie = (die) => {
    const j = Math.floor(Math.random()*6)+1;
    setDice(prev => {
      const newDice = [...prev]; //on crée une copie de dice ; comme le tableau est nouveau, React voit le changement et va refaire le re-render
      newDice[die] = <Dice key={die} number={j} alt={`${j}.png`} onClick={() => { relaunchDie(die); handleCount()}}/>;
      return newDice;
    })
  };

  return (
    <div>
      <main className={styles.main}>
        <img src='/logo.png' alt='Logo' className={styles.logo}/>
        <div className={styles.imagesContainer}>
          {dice}
          </div>
          <div className={styles.footer}>
            {btn && <button className={styles.launchBtn} onClick={handleClick}>LAUNCH</button>}
            </div>
      </main>
    </div>
  );
}

export default Home;
