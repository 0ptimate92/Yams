import styles from '../styles/Dice.module.css';
import { useState } from 'react';


function Dice(props) {

  const [count, setCount] = useState(0);

  const handleCount = () => {
    setCount(count+1);
  }

  return (
    <div>
      <main className={styles.main}>
        <img className={styles.diceImg} src={`${props.number}.png`} alt={props.number} onClick={()=>{handleCount();props.onClick}}/>
        {count}
      </main>
    </div>
  );
}

export default Dice;