let scoreStr = localStorage.getItem('score');

let score;

resetScore(scoreStr);

function resetScore(scoreStr) {

  score = scoreStr ? JSON.parse(scoreStr) : {
    win: 0,
    lost: 0,
    tie: 0,
  };

  score.displayScore = function () {
    return `Score => Won: ${score.win}, Lost: ${score.lost}, Tie: ${score.tie}`;
  };

  showResult();
}

function computerChoice() {

  let randomNumber = Math.random() * 3;

  if (randomNumber <= 1) {
    return 'bat';
  } else if (randomNumber <= 2) {
    return 'ball';
  } else {
    return 'stump';
  }
}

function getResult(userMove, computerMove) {

  if (userMove === 'bat') {

    if (computerMove === 'ball') {
      score.win++;
      return 'You Won!';
    }

    else if (computerMove === 'bat') {
      score.tie++;
      return 'Match Tie';
    }

    else {
      score.lost++;
      return 'Computer Won';
    }
  }

  else if (userMove === 'ball') {

    if (computerMove === 'stump') {
      score.win++;
      return 'You Won!';
    }

    else if (computerMove === 'ball') {
      score.tie++;
      return 'Match Tie';
    }

    else {
      score.lost++;
      return 'Computer Won';
    }
  }

  else if (userMove === 'stump') {

    if (computerMove === 'bat') {
      score.win++;
      return 'You Won!';
    }

    else if (computerMove === 'stump') {
      score.tie++;
      return 'Match Tie';
    }

    else {
      score.lost++;
      return 'Computer Won';
    }
  }
}

function showResult(userMove, computerMove, result) {

  localStorage.setItem('score', JSON.stringify(score));

  document.querySelector('#user-move').innerText =
    userMove ? `You chose: ${userMove}` : '';

  document.querySelector('#computer-move').innerText =
    computerMove ? `Computer chose: ${computerMove}` : '';

  document.querySelector('#result').innerText =
    result || '';

  document.querySelector('#score').innerText =
    score.displayScore();
}