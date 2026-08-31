export function checkGuess(guess, solution) {
  const solutionArray = solution.toLowerCase().split('');
  const guessArray = guess.toLowerCase().split('');
  
  const result = guessArray.map((letter) => ({
    letter: letter,
    status: 'absent'
  }));

  const letterCounts = {};
  for (const char of solutionArray) {
    letterCounts[char] = (letterCounts[char] || 0) + 1;
  }

  // Pass 1: Mark exact matches (correct - green)
  for (let i = 0; i < 5; i++) {
    if (guessArray[i] === solutionArray[i]) {
      result[i].status = 'correct';
      letterCounts[guessArray[i]]--;
    }
  }

  // Pass 2: Mark present matches (yellow)
  for (let i = 0; i < 5; i++) {
    if (result[i].status === 'correct') continue;

    const letter = guessArray[i];
    if (solutionArray.includes(letter) && letterCounts[letter] > 0) {
      result[i].status = 'present';
      letterCounts[letter]--;
    }
  }

  return result;
}