/* Build a Battle Game Component
When the user clicks the "Attack Enemey" Button, your code must do exactly these action:
When Player Attacks:
-Reduce enemyHealth by 10
-Increase playerScore by 5
-Increase attackCount by 1
-Keep playerName Unchangd
-Use previous state (prev)
-If enemyHealth become 0 or less, show message "Enemy Defeated"

Initial value or Default value
const[game, setGame]= useState({
  playerName:"Hero",
  enemyHealth:100,
  playerScore:0;
  attackCount:0
});
*/
import { useState } from "react";

interface Game {
  playerName: string;
  enemyHealth: number;
  playerScore: number;
  attackCount: number;
}

function App() {
  const [game, setGame] = useState<Game>({
    playerName: "Hero",
    enemyHealth: 100,
    playerScore: 0,
    attackCount: 0,
  });

  const attackEnemy = () => {
    setGame((prev) => ({
      ...prev,
      enemyHealth: prev.enemyHealth - 10,
      playerScore: prev.playerScore + 5,
      attackCount: prev.attackCount + 1,
    }));
  };

  return (
    <div>
      <h1>Battle Game</h1>

      <p>Player: {game.playerName}</p>
      <p>Enemy Health: {game.enemyHealth}</p>
      <p>Player Score: {game.playerScore}</p>
      <p>Attack Count: {game.attackCount}</p>
2
      <button
        onClick={attackEnemy}
        disabled={game.enemyHealth <= 0}
      >
        Attack Enemy
      </button>

      {game.enemyHealth <= 0 && (
        <h2>Enemy Defeated!</h2>
      )}
    </div>
  );
}

export default App;
