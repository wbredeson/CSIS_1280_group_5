# Project meeting notes
## Thursday, November 26, 2026
### Minutes
- Reviewed learning resources on Math.Random() function
- Applied Math.Random() function to William's demo project (Matching Game)
- Built out further features for Matching Game
- Set up GitHub repository and user accounts for William and Ruriha
- Set next meeting date for Thursday, December 3 at 1:30 PM in study room N3000B

### Action items
Before next meeting, both members will:
- [ ] Add personal information (name and student number) to README file
- [ ] Review W3Schools lesson on objects in JavaScript: https://www.w3schools.com/js/js_objects.asp
- [ ] Review Dr. Mirjalili's code base and leave comments describing major functionalities

### Recommendation from Dr.Saeed - Performance by level
Focus on the requirements of the project (what he asked us to implement), then if we had time and energy, work on displaying performance by level.

William will:
- [ ] Finish answer checking function for Matching Game
- [ ] Add feedback messages to Matching Game
- [ ] Write notes on how to generate level 1 linear equations

All of the above will be transferrable to the final version of the project.

Ruriha can work on:
- [ ] Creating a basic HTML layout for final project based on Dr. Mirjalili's code base
- [ ] Feedback: Display a red feedback message and reveal the correct answer when the student selects an incorrect answer.
- [ ] Streak counter: keep track of correct answers and automatically goes up to advanced level at streak 5. Reset streak when students inputs the incorrect answer.
- [ ] Create CSS FlexBox layout

## Thursday, December 3, 2026
### Minutes
- Reviewed William's code in file Linear_Equation_Scripts.js
- Reviewed project requirements and identified improvements we'll need to make to existing code
- Worked on creating a feature together: visual 'progress bar' with function to increment it upon trigger (correct answer)
- Divided tasks for each group member to work on (see below)
- Set next meeting for Thursday, December 10 at 1:30 PM in study room **N3000E**

### Action items
#### William
- [x] Write different implementation of 'shuffle' function that does not borrow as heavily from Dr. Mirjalili's example
- [x] Prevent assigning duplicate incorrect answers using do...while... loop
- [x] Write equation generation functions for levels 2 and 3
- [x] Add option for user to select initial difficulty level
- [x] Measure and display user's response time for current question (completed by Ruriha)
- [x] Display and update user statistics: (completed by Ruriha)
    - Number of correct answers
    - Number of incorrect answers
    - Accuracy (correct / total)
    - Average response time (sum(response times) / number of attempts)
- [x] **Stretch goal:** write equation generation functions for levels 4 and 5

#### Ruriha
- [x] Complete implementation of streak counter:
    - display progress bar
    - increase progress by 20% upon correct answer selection
    - reset progress upon incorrect answer selection
    - **Note:** don't worry about auto-advancing the difficulty level; wait until William has implemented the other levels first.
    - refer to example on W3Schools: https://www.w3schools.com/howto/howto_js_progressbar.asp
- [x] implement feedback feature:
    - display *green* confirmation message for correct answer
    - display *red* message for incorrect answer and reveal correct answer
- [ ] create CSS Flexbox layout for the page elements
- [ ] **Stretch goal:** write function to automatically present a new question after user selects an answer (with a brief delay)
## Thursday, December 10, 2026
### Minutes
- Reviewed code changes to date
  - Went over bug fixes and recent improvements
- Discussed remaining features to implement and divided remaining work between group members
- Wrote notes in README file regarding who completed which tasks
- Discussed nice-to-have features and discussed how to test/debug the program prior to submission  
# Action items
#### William
- [x] At end of createQuestion() function, reset focus to object *choice1*.
- [x] Update README.md file

#### Ruriha
- [ ] in checkAnswer() function, Add delay of 2 seconds before generating new question
- [ ] Advance game level when streak === 5
  - [ ] Ensure progress bar resets upon level advancement
  - [ ] Automatically end game when level 5 is complete (i.e. full streak at level 5)
- [ ] create **end game** button
- [ ] create **start new session** button
- [x] In CSS, reduce top/bottom margins so display fits on one screen without scrolling
- [ ] Update README.md file

