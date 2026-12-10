# CSIS 1280 Multimedia Web Development section 007 Term Project
## Group 5 members
  - William Bredeson, student #400349910
  - Ruriha Togo, student #300447789

## Linear Equation Game
This game tests users' mastery of solving simple linear equations (x has exponent value of 1) requiring only one or two operations to solve. ==add more description here==
### Difficulty Levels
The game comprises 5 difficulty levels as follows:
| Level | Description | Example |
|-------|-------------|---------|
| 1 | Addition of a constant; coefficient = 1 | x + 5 = 12 |
| 2 | Subtraction of a constant; coefficient = 1 | x - 8 = 15 |
| 3 | No constant; coefficient can be any positive single-digit integer | 4x = 28 |
| 4 | Addition of a constant; coefficient can be any positive single-digit integer | 3x + 5 = 20 |
| 5 | Unknown variable (x) on both sides of equation; coefficients can be any positive single-digit integer | 4x - 3 = 2x + 9 |

### Additional features
==add details here==
- game goes through level 5 and automatically ends upon completing level 5
- displays streak counter both as numeral and visually (incrementing progress bar)
### Known limitations
==add details here==
- parameters for answer spread and possible values for coefficients/constants are fixed; in future, could create 'teacher view' where these parameters can be changed
- similarly, delay before displaying next question is fixed at 2 seconds
## Group member contributions
William - 65%
    functions : initialize, generate equations, shuffle, randomInteger, display equations, event listeners
    HTML: some HTML elements like buttons
Ruriha - 35%
    functions: checkAnswer, nextQuestion, updateStatistics, updateDisplay, endGame
    most CSS
    HTML : set up two sections with hidden status, created elements for statistics and feedback
