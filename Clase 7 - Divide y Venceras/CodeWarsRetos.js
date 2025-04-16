const rps = (p1, p2) => {
    const valid = ['rock', 'paper', 'scissors'];
    if (!valid.includes(p1) || !valid.includes(p2)) {
        return 'No valido';
    }

    if (p1 === p2) return 'Empate';

    if (
        (p1 === 'scissors' && p2 === 'paper') ||
        (p1 === 'paper' && p2 === 'rock') ||
        (p1 === 'rock' && p2 === 'scissors')
    ) {
        return 'Jugador 1 gano';
    }

    return 'Jugador 2 gano';
};



console.log(rps('rock','paper'));

const rps2 = (p1,p2) => {

    if( p1 === 'scissors' && p2 === 'paper')return 'Jugador 1 gano'; 

    if( p1 === 'paper' && p2 === 'scissors')return 'Jugador 2 gano'; 
    
    if( p1 === 'rock' && p2 === 'paper')return 'Jugador 2 gano'; 

    if( p1 === 'paper' && p2 === 'rock') return 'Jugador 1 gano';

    if( p1 === 'scissor' && p2 === 'rock') return 'Jugador 1 gano';

    if( p1 === 'rock' && p2 === 'scissors')return 'Jugador 1 gano'; 

    if( p1 === p2 )return 'Empate'; 
    
    else return 'No valido';
}; 

console.log(rps2('rock','paper'));



const rps3 = (p1,p2) => {
    if (p1 === p2 ) return "Draw!";
    const result = { rock: "scissors", scissors : "paper", paper: "rock"};
    return result [p1] === p2 ? "Player 1 won " : "Player 2 won "; 
}

console.log(rps3('rock','paper'));
