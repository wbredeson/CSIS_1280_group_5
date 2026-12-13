# CSIS 1280 Multimedia Web Development section 007 Term Project
## Group 5 members
  - William Bredeson, student #400349910
  - Ruriha Togo, student #300447789

## Linear Equation Game
This math game challenges the user to solve simple linear equations. The equations are of the 1st degree (x has an exponent value of 1) and only require one or two operations to solve. However, as the user increases their 'streak' counter, the game automatically advances in difficulty level. The equations are randomly generated based on the parameters for the current level.
### Installation
The packaged ZIP file must be extracted to a directory on the user's PC. The game requires no further installation and has been tested on several modern browsers (Google Chrome, Mozilla Firefox, and Microsoft Edge).
### Starting the Game
![Game start screen with initial level selection](game_setup.png)
Upon startup, the user is prompted to select an initial difficulty level from the drop-down menu (see [Difficulty Levels](#difficulty-levels) below). Selecting **Start Practice** launches the main game display.
### User Interface
![game display showing example question and controls](game_display.png)
The page elements are listed below from top to bottom:
- **Title** : static page element.
- **Streak Counter** : indicates number of consecutive correct answers for current level.
- **Current Question** : generates a random equation based on current level parameters.
- **Answer Choices** : presents four buttons with possible answer choices for the value of *x*. Exactly one answer is correct, and each of the three distractor choices are unique.
- **Feedback Text** : indicates answer status (correct/incorrect) after user makes a selection. For incorrect answers, the correct answer is also provided.
- **Session Statistics** : displays the statistics for the current game session (see [Game Statistics](#game-statistics) below).
- **Control buttons** : allow the user to display additional information or end the current session.

### Game Flow
The page uses common HTML form elements such as buttons and drop-down menus. The user selects an answer from four provided 'choice' buttons. Additional game controls, like displaying results or ending the session, are also controlled via buttons.
After the user makes their selection, they are provided with immediate feedback. The streak counter also increases or resets. The game then automatically advances to a new question after a brief delay.
### Game Statistics
The display tracks several statistics for the current session, including 
- Total number of correct answers
- Total number of incorrect answers
- Accuracy (ratio of correct answers to total answers)
- Response time for last question (in seconds)
- Average response time (in seconds)

At any time, the user may display more detailed statistics using the **show statistics** button.

### Difficulty Levels
| Level | Description | Example |
|-------|-------------|---------|
| 1 | Addition of a constant; coefficient = 1 | x + 5 = 12 |
| 2 | Subtraction of a constant; coefficient = 1 | x - 8 = 15 |
| 3 | No constant; coefficient is a positive single-digit integer greater than 1 | 4x = 28 |
| 4 | Addition of a constant; coefficient is a positive integer greater than 1 | 3x + 5 = 20 |
| 5 | Unknown variable (x) on both sides of equation; coefficients are *unique*, positive integers greater than 1 | 4x - 3 = 2x + 9 |

Upon startup, the user may select the initial difficulty level. 
### Streak Counter
The game features a *streak counter*, which tracks the number of consecutive correct answers for the current difficulty level. The counter has a maximum value of 5 and resets upon an incorrect selection.
Once the user reaches the maximum streak value, the game automatically advances to the next difficulty level. If the user has completed the highest difficulty level (level 5), the game ends.
### Additional Features
The game goes beyondt the basic product specifications by providing an increased difficulty challenge (up to level 5).
Additionally, it enhances the game display by displaying the streak counter both visually (as an incrementing progress bar) and numerically (as an integer and a percentage).
### Known Limitations
The program runs according to specifications and has been tested in several browser environments. However, it lacks flexibility in that many of its game parameters are hard-coded and inaccessible to the user. For instance, the parameter for answer spread (difference in absolute value between the value for x and distractor choices) is set at 5, and the range of possible values for coefficients and constants are similarly fixed by level (between 2 to 12 and -25 to 25, respectively). In the future, the game could include a set of 'teacher' controls that allow the user to modify these parameters.
Similarly, the delay before the program automatically displays the next question is fixed at 2 seconds.
## Group member contributions
The project was a group effort, and both members met regularly to discuss the program parameters and troubleshoot issues. The breakdown in task assignments was as follows:
### William - 65%
- Primarily wrote the JavaScript functions to:
  - initialize the game
  - generate equations
  - shuffle answer choices
  - generate a random integer (invoked in previous two functions)
  - display equation
  - trigger above functions (event listeners)
- Also designed some HTML elements like the buttons and the order of page elements
### Ruriha - 35%
- Primarily wrote JavaScript functions to: 
  - Check the user's answer and provide appropriate feedback
  - Advance to the next question automatically
  - Update the session statistics after each question
  - Display the updated statistics
  - Display final report
  - End the game upon completing level 5 or when user selects **End Practice** button.
  - Display a new session screen (click a button and go back to the first screen which people choose the levels)
- Designed the style sheet (CSS), including the visual display for the streak counter.
- For the HTML file,
  - set up two page sections that toggle between *hidden* and *displayed*
  - created page elements for user feedback and game statistics
