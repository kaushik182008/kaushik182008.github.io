import{A as e,E as t,k as n,w as r}from"./index-nFbCaDTG.js";import{t as i}from"./createLucideIcon-DD91NFTU.js";var a=i(`arrow-left`,[[`path`,{d:`m12 19-7-7 7-7`,key:`1l729n`}],[`path`,{d:`M19 12H5`,key:`x3x0zl`}]]),o=i(`check`,[[`path`,{d:`M20 6 9 17l-5-5`,key:`1gmf2c`}]]),s=i(`copy`,[[`rect`,{width:`14`,height:`14`,x:`8`,y:`8`,rx:`2`,ry:`2`,key:`17jyea`}],[`path`,{d:`M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2`,key:`zix9uf`}]]),c=i(`download`,[[`path`,{d:`M12 15V3`,key:`m9g1x1`}],[`path`,{d:`M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4`,key:`ih7n3h`}],[`path`,{d:`m7 10 5 5 5-5`,key:`brsn70`}]]),l=e(n()),u={projectNo:`12`,title:`Rock Paper Scissors Game`,subject:`C Programming`,problemStatement:`Create a game that allows a user to play Rock Paper Scissors against the computer and maintains the scores.`,introduction:[`Rock Paper Scissors is a simple hand game played between two players. Each player picks Rock, Paper or Scissors at the same time, and a fixed set of rules decides who wins.`,`In this project the game is written in the C programming language. The user plays against the computer through a menu on the screen. The computer picks its move at random, the program decides the winner, keeps the score, and saves every round in a text file so that old games can be viewed later.`],problemExplained:[`The problem is to build a small game in C where one human player can play Rock Paper Scissors against the computer as many times as they like, without the program losing track of the score.`,`The player types 1 for Rock, 2 for Paper or 3 for Scissors. The computer chooses a number from 1 to 3 using rand(). The program compares the two choices: Rock beats Scissors, Paper beats Rock, Scissors beats Paper, and the same choice is a draw.`,`Three counters keep the score: player wins, computer wins and draws. The winner of a round gets 1 point, the score board is shown after every round, and each round is added to the file rps_records.txt.`],objectives:[`Let the user play Rock Paper Scissors against the computer.`,`Generate the computer's move randomly using rand() and srand().`,`Decide the winner of each round correctly using the standard rules.`,`Maintain and display player wins, computer wins and draws after every round.`,`Allow the user to play any number of rounds and to restart the score.`,`Save every round in a file and show the saved game history when asked.`,`Check every input and show a clear message when the input is wrong.`,`Practise variables, operators, conditions, loops, arrays, strings, functions, structures and file handling in C.`],algorithm:[`Start.`,`Set playerWins, computerWins, draws and roundsPlayed to 0. Call srand(time(NULL)) so the computer's moves are different in every run.`,`Read the player's name. If nothing is typed, use the name "Player".`,`Display the main menu: 1. Play Game, 2. View Score, 3. View Game History, 4. Restart (Reset Score), 5. How to Play, 6. Exit.`,`Read the option. If it is not a whole number from 1 to 6, print "Invalid option" and go back to Step 4.`,`If the option is 1 (Play Game): (a) Ask the player to choose 1. Rock, 2. Paper or 3. Scissors. If the choice is not 1, 2 or 3, print "Invalid choice" and ask again. (b) Generate the computer's choice as rand() % 3 + 1. (c) Display both choices. (d) Compare the choices: if both are the same it is a Draw and draws is increased by 1; if the player has Rock against Scissors, Paper against Rock, or Scissors against Paper, the Player wins and playerWins is increased by 1; otherwise the Computer wins and computerWins is increased by 1. (e) Increase roundsPlayed by 1 and display the result and the updated score board. (f) Save the round (round number, player name, both choices and the winner) at the end of the file rps_records.txt. If the file cannot be opened, print an error message. (g) Ask "Do you want to play again? (y/n)". If the answer is not y or n, ask again. If it is y, go back to (a). If it is n, go back to Step 4.`,`If the option is 2, display the score board and go back to Step 4.`,`If the option is 3, open rps_records.txt for reading. If the file does not exist, print "No saved game records found". Otherwise read every record with fscanf(), display them as a table, close the file and go back to Step 4.`,`If the option is 4, set all scores back to 0 and go back to Step 4.`,`If the option is 5, display the rules of the game and go back to Step 4.`,`If the option is 6, display the final summary (the rounds of this session, the final scores and the overall winner) and a goodbye message.`,`Stop.`],functions:[[`main()`,`Starts the program, shows the menu in a while loop and uses a switch statement to call the right function.`],[`displayMenu()`,`Prints the six menu options.`],[`readNumber()`,`Reads one line from the keyboard and returns it as a number, or -1 if it is not a valid number.`],[`getPlayerName()`,`Reads the player's name as a string.`],[`getPlayerChoice()`,`Asks for Rock, Paper or Scissors and repeats until 1, 2 or 3 is entered.`],[`generateComputerChoice()`,`Returns a random number 1, 2 or 3 using rand().`],[`determineWinner()`,`Compares the two choices with if-else and returns Draw, Player wins or Computer wins.`],[`displayScore()`,`Prints the score board from the Score structure.`],[`saveGameRecord()`,`Appends one round to rps_records.txt using fopen(), fprintf() and fclose().`],[`viewGameHistory()`,`Reads all saved rounds with fscanf() and prints them as a table.`],[`countSavedRecords()`,`Counts the rounds already in the file so round numbers continue.`],[`askPlayAgain()`,`Asks y/n and repeats until the answer is valid.`],[`playGame()`,`Plays rounds in a do-while loop: choices, winner, score, save, play again.`],[`showInstructions()`,`Prints the rules of the game.`],[`showSessionSummary()`,`On exit, lists this session's rounds with a for loop and shows the final result.`]],concepts:[[`Variables and data types`,`int counters such as option, playerChoice and count; char arrays for text.`],[`Operators`,`% in rand() % 3 + 1, ++ to add a point, ==, && and || to compare choices.`],[`if, if-else, switch`,`determineWinner() uses if-else; the main menu uses switch with case 1 to case 6.`],[`Loops`,`while for the menu, do-while for playing again, for in the final summary.`],[`Arrays`,`CHOICE_NAMES[3][10] holds the three move names; session[] holds this run's rounds.`],[`Strings`,`Player name read with fgets(); strcpy(), strlen() and strchr() from string.h.`],[`Functions`,`15 functions (main and 14 others), each doing one job.`],[`Structures`,`struct Score for the live score and struct GameRecord for one saved round.`],[`File handling`,`fopen(), fprintf(), fscanf() and fclose() on rps_records.txt, with a NULL check.`],[`Random numbers`,`srand(time(NULL)) once in main(), then rand() for every computer move.`]],testCases:[{no:1,title:`Normal gameplay — the player wins`,input:`Name: Tejaswin, menu option 1, choice 1 (Rock), play again: n, menu option 6`,expected:`The computer happened to choose Scissors. The program prints "YOU WIN this round! Rock beats Scissors.", the score board shows Player wins = 1, the round is saved, and the final summary says "Overall winner: YOU!".`,explanation:`Rock (1) against Scissors (3) matches the first winning condition in determineWinner(), so it returns PLAYER_WINS and playerWins is increased by 1.`},{no:2,title:`A draw, then the computer wins, then view history`,input:`Name: Tejaswin, menu option 1, choice 2 (Paper), play again: y, choice 3 (Scissors), play again: n, menu option 3, menu option 6`,expected:`Round 1: the computer also chose Paper, so the result is a draw (Draws = 1). Round 2: the computer chose Rock, so "COMPUTER WINS this round! Rock beats Scissors." (Computer wins = 1). Option 3 then shows both rounds read back from the file.`,explanation:`Equal choices return DRAW. Scissors against Rock is not a winning pair for the player, so the else part returns COMPUTER_WINS. The history table proves the records were saved and read from the file.`},{no:3,title:`Invalid input handling`,input:`Name: Tejaswin, menu options 9 and abc (both wrong), then 1; choices 5 and rock (both wrong), then 3; play again: maybe (wrong), then n; menu option 6`,expected:`Each wrong entry gets a message — "Invalid option! Please enter a number from 1 to 6.", "Invalid choice! Please enter only 1, 2 or 3." and "Invalid input! Please type y for yes or n for no." — and the program asks again. Nothing is counted until a valid choice is given.`,explanation:`readNumber() reads the whole line and returns -1 when it is not a valid number, so letters can never crash the program or cause an endless loop. The loops repeat until the input is valid.`}],testNote:`The computer's move is random, so its choice will be different each time you run the program. The outputs shown were captured from real runs of the compiled program.`,result:[`The program was compiled with GCC without any errors or warnings and was run with valid and invalid inputs. In every test it chose the winner correctly, updated and displayed the scores after each round, saved every round in rps_records.txt and showed the saved history when asked.`,`Wrong inputs such as letters, numbers outside the allowed range and empty lines were all rejected with a clear message, and the program continued normally. The project therefore meets all of its objectives.`],conclusion:[`This project helped us understand how a complete C program is built from small parts. Decision-making was practised with if-else in determineWinner() and with switch in the menu. Loops were used to repeat the menu, to repeat rounds and to list records. Breaking the program into functions made each part easy to write, test and explain.`,`Structures allowed us to keep related data together (the score, and one game record), arrays and strings were used for the move names and the player's name, and file handling made the game records permanent even after the program is closed.`,`In future the game could be extended with a two-player mode, a best-of-N match option or a saved high-score table.`]},d=`/*
 * ============================================================
 *  Project No. 12 : ROCK PAPER SCISSORS GAME
 *  Subject        : C Programming
 *
 *  Problem Statement:
 *  Create a game that allows a user to play Rock Paper Scissors
 *  against the computer and maintains the scores.
 *
 *  Team Members (4):
 *    1. ____________________   Roll No: __________
 *    2. ____________________   Roll No: __________
 *    3. ____________________   Roll No: __________
 *    4. ____________________   Roll No: __________
 *
 *  How to compile :  gcc rps_game.c -o rps_game
 *  How to run     :  ./rps_game        (Windows: rps_game.exe)
 * ============================================================
 */

#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <time.h>

/* ---------- Constants ---------- */
#define RECORD_FILE  "rps_records.txt"  /* file where every round is saved */
#define NAME_LENGTH  30                 /* maximum length of player name   */
#define MAX_SESSION  100                /* rounds remembered in one run    */
#define LINE_LENGTH  100                /* size of the keyboard input line */

/* Values returned by determineWinner() */
#define DRAW          0
#define PLAYER_WINS   1
#define COMPUTER_WINS 2

/* ---------- Structures ---------- */

/* Keeps the live score of the current game session */
struct Score {
    int playerWins;
    int computerWins;
    int draws;
    int roundsPlayed;
};

/* One line of the game history (one round) */
struct GameRecord {
    int  roundNo;
    char playerName[NAME_LENGTH];
    char playerChoice[10];
    char computerChoice[10];
    char winner[10];            /* "Player", "Computer" or "Draw" */
};

/* ---------- Global array of strings ---------- */
/* Index 0 = Rock, 1 = Paper, 2 = Scissors (choice number - 1) */
const char CHOICE_NAMES[3][10] = { "Rock", "Paper", "Scissors" };

/* ---------- Function prototypes ---------- */
void displayMenu(void);
int  readNumber(void);
void getPlayerName(char name[]);
int  getPlayerChoice(void);
int  generateComputerChoice(void);
int  determineWinner(int playerChoice, int computerChoice);
void displayScore(struct Score score);
int  saveGameRecord(struct GameRecord record);
int  countSavedRecords(void);
void viewGameHistory(void);
void showInstructions(void);
int  askPlayAgain(void);
void playGame(struct Score *score, const char playerName[],
              struct GameRecord session[], int *sessionCount);
void showSessionSummary(struct GameRecord session[], int sessionCount,
                        struct Score score);

/* ============================================================
 *  main() : program starts here
 * ============================================================ */
int main(void)
{
    struct Score score = { 0, 0, 0, 0 };        /* all scores start at 0 */
    struct GameRecord session[MAX_SESSION];     /* rounds of this run    */
    int  sessionCount = 0;
    char playerName[NAME_LENGTH];
    int  option;
    int  running = 1;

    srand((unsigned int) time(NULL));   /* different random numbers each run */

    printf("==============================================\\n");
    printf("        ROCK  PAPER  SCISSORS  GAME\\n");
    printf("==============================================\\n");

    getPlayerName(playerName);
    printf("Welcome, %s! Let us play against the computer.\\n", playerName);

    while (running == 1) {
        displayMenu();
        option = readNumber();

        switch (option) {
        case 1:
            playGame(&score, playerName, session, &sessionCount);
            break;
        case 2:
            displayScore(score);
            break;
        case 3:
            viewGameHistory();
            break;
        case 4:
            score.playerWins   = 0;
            score.computerWins = 0;
            score.draws        = 0;
            score.roundsPlayed = 0;
            printf("\\nScores have been reset to zero. A new game starts now.\\n");
            break;
        case 5:
            showInstructions();
            break;
        case 6:
        case -2:                        /* -2 means the input has ended */
            running = 0;
            break;
        default:
            printf("\\nInvalid option! Please enter a number from 1 to 6.\\n");
        }
    }

    showSessionSummary(session, sessionCount, score);
    printf("\\nThank you for playing, %s. Goodbye!\\n", playerName);
    return 0;
}

/* ------------------------------------------------------------
 *  displayMenu() : prints the main menu
 * ------------------------------------------------------------ */
void displayMenu(void)
{
    printf("\\n---------------- MAIN MENU ----------------\\n");
    printf(" 1. Play Game\\n");
    printf(" 2. View Score\\n");
    printf(" 3. View Game History\\n");
    printf(" 4. Restart (Reset Score)\\n");
    printf(" 5. How to Play\\n");
    printf(" 6. Exit\\n");
    printf("-------------------------------------------\\n");
    printf("Enter your option (1-6): ");
}

/* ------------------------------------------------------------
 *  readNumber() : reads one whole line and converts it to a number.
 *  Returns the number typed by the user,
 *          -1 if the input is not a valid whole number,
 *          -2 if there is no more input (end of file).
 *  Reading the whole line means wrong input such as "abc" or
 *  "2x" can never crash the program or cause an endless loop.
 * ------------------------------------------------------------ */
int readNumber(void)
{
    char line[LINE_LENGTH];
    int  number;
    char extra;

    if (fgets(line, sizeof(line), stdin) == NULL) {
        return -2;
    }

    /* If the line was longer than the buffer, throw the rest away */
    if (strchr(line, '\\n') == NULL) {
        int ch;
        while ((ch = getchar()) != '\\n' && ch != EOF) {
            /* skip */
        }
    }

    /* Exactly one number and nothing else must be present */
    if (sscanf(line, "%d %c", &number, &extra) != 1) {
        return -1;
    }
    if (number < 0) {
        return -1;
    }
    return number;
}

/* ------------------------------------------------------------
 *  getPlayerName() : reads the player's name as a string.
 *  Spaces are changed to '_' so the name is stored as one word
 *  in the record file. An empty name becomes "Player".
 * ------------------------------------------------------------ */
void getPlayerName(char name[])
{
    int i;
    int length;
    int letters;

    printf("Enter your name: ");
    if (fgets(name, NAME_LENGTH, stdin) == NULL) {
        strcpy(name, "Player");
        return;
    }

    length = (int) strlen(name);
    if (length > 0 && name[length - 1] == '\\n') {
        name[length - 1] = '\\0';        /* remove the Enter key */
        length--;
    } else {
        int ch;                         /* name was too long: skip the rest */
        while ((ch = getchar()) != '\\n' && ch != EOF) {
            /* skip */
        }
    }

    letters = 0;                        /* characters that are not spaces */
    for (i = 0; i < length; i++) {
        if (name[i] == ' ' || name[i] == '\\t') {
            name[i] = '_';
        } else {
            letters++;
        }
    }

    if (letters == 0) {
        strcpy(name, "Player");
        printf("No name entered, so you will be called \\"Player\\".\\n");
    }
}

/* ------------------------------------------------------------
 *  getPlayerChoice() : asks the player for Rock, Paper or Scissors
 *  and repeats until a valid choice (1, 2 or 3) is entered.
 *  Returns 1, 2 or 3 (or 0 if the input has ended).
 * ------------------------------------------------------------ */
int getPlayerChoice(void)
{
    int choice;

    while (1) {
        printf("\\nChoose your move:\\n");
        printf(" 1. Rock\\n");
        printf(" 2. Paper\\n");
        printf(" 3. Scissors\\n");
        printf("Enter your choice (1-3): ");

        choice = readNumber();

        if (choice >= 1 && choice <= 3) {
            return choice;
        } else if (choice == -2) {
            return 0;
        } else {
            printf("Invalid choice! Please enter only 1, 2 or 3.\\n");
        }
    }
}

/* ------------------------------------------------------------
 *  generateComputerChoice() : returns a random number 1, 2 or 3
 * ------------------------------------------------------------ */
int generateComputerChoice(void)
{
    return (rand() % 3) + 1;
}

/* ------------------------------------------------------------
 *  determineWinner() : compares the two choices.
 *  1 = Rock, 2 = Paper, 3 = Scissors
 *  Rules: Rock beats Scissors, Paper beats Rock, Scissors beats Paper.
 * ------------------------------------------------------------ */
int determineWinner(int playerChoice, int computerChoice)
{
    if (playerChoice == computerChoice) {
        return DRAW;
    } else if ((playerChoice == 1 && computerChoice == 3) ||
               (playerChoice == 2 && computerChoice == 1) ||
               (playerChoice == 3 && computerChoice == 2)) {
        return PLAYER_WINS;
    } else {
        return COMPUTER_WINS;
    }
}

/* ------------------------------------------------------------
 *  displayScore() : prints the current score board
 * ------------------------------------------------------------ */
void displayScore(struct Score score)
{
    printf("\\n*********** SCORE BOARD ***********\\n");
    printf(" Rounds played : %d\\n", score.roundsPlayed);
    printf(" Player wins   : %d\\n", score.playerWins);
    printf(" Computer wins : %d\\n", score.computerWins);
    printf(" Draws         : %d\\n", score.draws);
    printf("***********************************\\n");
}

/* ------------------------------------------------------------
 *  saveGameRecord() : adds one round to the end of the record file.
 *  Returns 1 if saved, 0 if the file could not be opened.
 * ------------------------------------------------------------ */
int saveGameRecord(struct GameRecord record)
{
    FILE *fp;

    fp = fopen(RECORD_FILE, "a");       /* "a" = append at the end */
    if (fp == NULL) {
        printf("Error: could not open %s to save the record.\\n", RECORD_FILE);
        return 0;
    }

    fprintf(fp, "%d %s %s %s %s\\n",
            record.roundNo, record.playerName, record.playerChoice,
            record.computerChoice, record.winner);
    fclose(fp);
    return 1;
}

/* ------------------------------------------------------------
 *  countSavedRecords() : counts the rounds already saved in the
 *  file, so that new rounds continue the numbering.
 * ------------------------------------------------------------ */
int countSavedRecords(void)
{
    FILE *fp;
    struct GameRecord record;
    int count = 0;

    fp = fopen(RECORD_FILE, "r");
    if (fp == NULL) {
        return 0;                       /* no file yet = no records */
    }

    while (fscanf(fp, "%d %29s %9s %9s %9s",
                  &record.roundNo, record.playerName, record.playerChoice,
                  record.computerChoice, record.winner) == 5) {
        count++;
    }
    fclose(fp);
    return count;
}

/* ------------------------------------------------------------
 *  viewGameHistory() : reads all saved rounds from the file
 *  and prints them as a table.
 * ------------------------------------------------------------ */
void viewGameHistory(void)
{
    FILE *fp;
    struct GameRecord record;
    int count = 0;

    fp = fopen(RECORD_FILE, "r");       /* "r" = read */
    if (fp == NULL) {
        printf("\\nNo saved game records found yet. Play a round first!\\n");
        return;
    }

    printf("\\n======================= GAME HISTORY =======================\\n");
    printf("%-6s %-15s %-10s %-10s %-10s\\n",
           "Round", "Player", "You", "Computer", "Winner");
    printf("------------------------------------------------------------\\n");

    while (fscanf(fp, "%d %29s %9s %9s %9s",
                  &record.roundNo, record.playerName, record.playerChoice,
                  record.computerChoice, record.winner) == 5) {
        printf("%-6d %-15s %-10s %-10s %-10s\\n",
               record.roundNo, record.playerName, record.playerChoice,
               record.computerChoice, record.winner);
        count++;
    }
    fclose(fp);

    printf("------------------------------------------------------------\\n");
    if (count == 0) {
        printf("The record file is empty.\\n");
    } else {
        printf("Total saved rounds: %d\\n", count);
    }
}

/* ------------------------------------------------------------
 *  showInstructions() : explains the rules of the game
 * ------------------------------------------------------------ */
void showInstructions(void)
{
    printf("\\n--------------- HOW TO PLAY ---------------\\n");
    printf(" 1. You choose Rock, Paper or Scissors.\\n");
    printf(" 2. The computer also chooses one at random.\\n");
    printf(" 3. Rock beats Scissors.\\n");
    printf(" 4. Paper beats Rock.\\n");
    printf(" 5. Scissors beats Paper.\\n");
    printf(" 6. Same choice = Draw.\\n");
    printf(" 7. The winner of each round gets 1 point.\\n");
    printf(" 8. Every round is saved in %s.\\n", RECORD_FILE);
    printf("-------------------------------------------\\n");
}

/* ------------------------------------------------------------
 *  askPlayAgain() : asks y/n and repeats until the answer is valid.
 *  Returns 1 for yes and 0 for no.
 * ------------------------------------------------------------ */
int askPlayAgain(void)
{
    char line[LINE_LENGTH];

    while (1) {
        printf("\\nDo you want to play again? (y/n): ");

        if (fgets(line, sizeof(line), stdin) == NULL) {
            return 0;
        }
        if (strchr(line, '\\n') == NULL) {
            int ch;
            while ((ch = getchar()) != '\\n' && ch != EOF) {
                /* skip */
            }
        }

        if ((line[0] == 'y' || line[0] == 'Y') && line[1] == '\\n') {
            return 1;
        } else if ((line[0] == 'n' || line[0] == 'N') && line[1] == '\\n') {
            return 0;
        } else {
            printf("Invalid input! Please type y for yes or n for no.\\n");
        }
    }
}

/* ------------------------------------------------------------
 *  playGame() : plays rounds again and again until the player
 *  says "n". Each round: get choices -> find winner -> update
 *  score -> show score -> save record.
 * ------------------------------------------------------------ */
void playGame(struct Score *score, const char playerName[],
              struct GameRecord session[], int *sessionCount)
{
    int playerChoice;
    int computerChoice;
    int result;
    int playAgain;
    struct GameRecord record;

    do {
        playerChoice = getPlayerChoice();
        if (playerChoice == 0) {
            return;                     /* input ended */
        }
        computerChoice = generateComputerChoice();

        printf("\\nYou chose      : %s\\n", CHOICE_NAMES[playerChoice - 1]);
        printf("Computer chose : %s\\n", CHOICE_NAMES[computerChoice - 1]);

        result = determineWinner(playerChoice, computerChoice);

        /* Fill the record for this round */
        record.roundNo = countSavedRecords() + 1;
        strcpy(record.playerName, playerName);
        strcpy(record.playerChoice, CHOICE_NAMES[playerChoice - 1]);
        strcpy(record.computerChoice, CHOICE_NAMES[computerChoice - 1]);

        /* Announce the winner and update the scores */
        score->roundsPlayed++;
        if (result == PLAYER_WINS) {
            printf("Result         : YOU WIN this round! %s beats %s.\\n",
                   CHOICE_NAMES[playerChoice - 1],
                   CHOICE_NAMES[computerChoice - 1]);
            score->playerWins++;
            strcpy(record.winner, "Player");
        } else if (result == COMPUTER_WINS) {
            printf("Result         : COMPUTER WINS this round! %s beats %s.\\n",
                   CHOICE_NAMES[computerChoice - 1],
                   CHOICE_NAMES[playerChoice - 1]);
            score->computerWins++;
            strcpy(record.winner, "Computer");
        } else {
            printf("Result         : It is a DRAW! Both chose %s.\\n",
                   CHOICE_NAMES[playerChoice - 1]);
            score->draws++;
            strcpy(record.winner, "Draw");
        }

        displayScore(*score);

        if (saveGameRecord(record) == 1) {
            printf("Round saved to %s.\\n", RECORD_FILE);
        }

        /* Also remember the round in the array for the final summary */
        if (*sessionCount < MAX_SESSION) {
            session[*sessionCount] = record;
            (*sessionCount)++;
        }

        playAgain = askPlayAgain();
    } while (playAgain == 1);
}

/* ------------------------------------------------------------
 *  showSessionSummary() : shown on exit. Uses a for loop over
 *  the array of structures to list the rounds of this run.
 * ------------------------------------------------------------ */
void showSessionSummary(struct GameRecord session[], int sessionCount,
                        struct Score score)
{
    int i;

    printf("\\n============== FINAL SUMMARY ==============\\n");
    if (sessionCount == 0) {
        printf("No rounds were played in this session.\\n");
    } else {
        for (i = 0; i < sessionCount; i++) {
            printf(" %2d) %-9s vs %-9s -> %s\\n", i + 1,
                   session[i].playerChoice, session[i].computerChoice,
                   session[i].winner);
        }
    }
    displayScore(score);

    if (score.playerWins > score.computerWins) {
        printf("Overall winner: YOU!\\n");
    } else if (score.computerWins > score.playerWins) {
        printf("Overall winner: COMPUTER.\\n");
    } else {
        printf("Overall result: It is a tie.\\n");
    }
}
`,f=`==============================================
        ROCK  PAPER  SCISSORS  GAME
==============================================
Enter your name: Tejaswin
Welcome, Tejaswin! Let us play against the computer.

---------------- MAIN MENU ----------------
 1. Play Game
 2. View Score
 3. View Game History
 4. Restart (Reset Score)
 5. How to Play
 6. Exit
-------------------------------------------
Enter your option (1-6): 1

Choose your move:
 1. Rock
 2. Paper
 3. Scissors
Enter your choice (1-3): 1

You chose      : Rock
Computer chose : Scissors
Result         : YOU WIN this round! Rock beats Scissors.

*********** SCORE BOARD ***********
 Rounds played : 1
 Player wins   : 1
 Computer wins : 0
 Draws         : 0
***********************************
Round saved to rps_records.txt.

Do you want to play again? (y/n): n

---------------- MAIN MENU ----------------
 1. Play Game
 2. View Score
 3. View Game History
 4. Restart (Reset Score)
 5. How to Play
 6. Exit
-------------------------------------------
Enter your option (1-6): 6

============== FINAL SUMMARY ==============
  1) Rock      vs Scissors  -> Player

*********** SCORE BOARD ***********
 Rounds played : 1
 Player wins   : 1
 Computer wins : 0
 Draws         : 0
***********************************
Overall winner: YOU!

Thank you for playing, Tejaswin. Goodbye!
`,p=`==============================================
        ROCK  PAPER  SCISSORS  GAME
==============================================
Enter your name: Tejaswin
Welcome, Tejaswin! Let us play against the computer.

---------------- MAIN MENU ----------------
 1. Play Game
 2. View Score
 3. View Game History
 4. Restart (Reset Score)
 5. How to Play
 6. Exit
-------------------------------------------
Enter your option (1-6): 1

Choose your move:
 1. Rock
 2. Paper
 3. Scissors
Enter your choice (1-3): 2

You chose      : Paper
Computer chose : Paper
Result         : It is a DRAW! Both chose Paper.

*********** SCORE BOARD ***********
 Rounds played : 1
 Player wins   : 0
 Computer wins : 0
 Draws         : 1
***********************************
Round saved to rps_records.txt.

Do you want to play again? (y/n): y

Choose your move:
 1. Rock
 2. Paper
 3. Scissors
Enter your choice (1-3): 3

You chose      : Scissors
Computer chose : Rock
Result         : COMPUTER WINS this round! Rock beats Scissors.

*********** SCORE BOARD ***********
 Rounds played : 2
 Player wins   : 0
 Computer wins : 1
 Draws         : 1
***********************************
Round saved to rps_records.txt.

Do you want to play again? (y/n): n

---------------- MAIN MENU ----------------
 1. Play Game
 2. View Score
 3. View Game History
 4. Restart (Reset Score)
 5. How to Play
 6. Exit
-------------------------------------------
Enter your option (1-6): 3

======================= GAME HISTORY =======================
Round  Player          You        Computer   Winner    
------------------------------------------------------------
1      Tejaswin        Paper      Paper      Draw      
2      Tejaswin        Scissors   Rock       Computer  
------------------------------------------------------------
Total saved rounds: 2

---------------- MAIN MENU ----------------
 1. Play Game
 2. View Score
 3. View Game History
 4. Restart (Reset Score)
 5. How to Play
 6. Exit
-------------------------------------------
Enter your option (1-6): 6

============== FINAL SUMMARY ==============
  1) Paper     vs Paper     -> Draw
  2) Scissors  vs Rock      -> Computer

*********** SCORE BOARD ***********
 Rounds played : 2
 Player wins   : 0
 Computer wins : 1
 Draws         : 1
***********************************
Overall winner: COMPUTER.

Thank you for playing, Tejaswin. Goodbye!
`,m=`==============================================
        ROCK  PAPER  SCISSORS  GAME
==============================================
Enter your name: Tejaswin
Welcome, Tejaswin! Let us play against the computer.

---------------- MAIN MENU ----------------
 1. Play Game
 2. View Score
 3. View Game History
 4. Restart (Reset Score)
 5. How to Play
 6. Exit
-------------------------------------------
Enter your option (1-6): 9

Invalid option! Please enter a number from 1 to 6.

---------------- MAIN MENU ----------------
 1. Play Game
 2. View Score
 3. View Game History
 4. Restart (Reset Score)
 5. How to Play
 6. Exit
-------------------------------------------
Enter your option (1-6): abc

Invalid option! Please enter a number from 1 to 6.

---------------- MAIN MENU ----------------
 1. Play Game
 2. View Score
 3. View Game History
 4. Restart (Reset Score)
 5. How to Play
 6. Exit
-------------------------------------------
Enter your option (1-6): 1

Choose your move:
 1. Rock
 2. Paper
 3. Scissors
Enter your choice (1-3): 5
Invalid choice! Please enter only 1, 2 or 3.

Choose your move:
 1. Rock
 2. Paper
 3. Scissors
Enter your choice (1-3): rock
Invalid choice! Please enter only 1, 2 or 3.

Choose your move:
 1. Rock
 2. Paper
 3. Scissors
Enter your choice (1-3): 3

You chose      : Scissors
Computer chose : Paper
Result         : YOU WIN this round! Scissors beats Paper.

*********** SCORE BOARD ***********
 Rounds played : 1
 Player wins   : 1
 Computer wins : 0
 Draws         : 0
***********************************
Round saved to rps_records.txt.

Do you want to play again? (y/n): maybe
Invalid input! Please type y for yes or n for no.

Do you want to play again? (y/n): n

---------------- MAIN MENU ----------------
 1. Play Game
 2. View Score
 3. View Game History
 4. Restart (Reset Score)
 5. How to Play
 6. Exit
-------------------------------------------
Enter your option (1-6): 6

============== FINAL SUMMARY ==============
  1) Scissors  vs Paper     -> Player

*********** SCORE BOARD ***********
 Rounds played : 1
 Player wins   : 1
 Computer wins : 0
 Draws         : 0
***********************************
Overall winner: YOU!

Thank you for playing, Tejaswin. Goodbye!
`,h=`/assets/c-flowchart-DS_SYYVy.svg`,g=t(),_=[f,p,m],v=[[`title`,`A. Project title`],[`problem`,`B. Problem & objectives`],[`algorithm`,`C. Algorithm`],[`flowchart`,`D. Flowchart`],[`code`,`E. C source code`],[`samples`,`F. Sample input & output`],[`result`,`G. Result & conclusion`]];function y(e,t){let n=URL.createObjectURL(new Blob([e],{type:`text/x-c;charset=utf-8`})),r=document.createElement(`a`);r.href=n,r.download=t,document.body.appendChild(r),r.click(),r.remove(),setTimeout(()=>URL.revokeObjectURL(n),3e4)}function b({id:e,heading:t,children:n}){return(0,g.jsxs)(`section`,{id:e,"aria-labelledby":`${e}-heading`,className:`scroll-mt-6 rounded-[28px] border border-border bg-card p-5 shadow-panel sm:p-7`,children:[(0,g.jsx)(`h2`,{id:`${e}-heading`,className:`mb-4 font-display text-xl font-extrabold sm:text-2xl`,children:t}),(0,g.jsx)(`div`,{className:`flex flex-col gap-3 text-[15px] leading-relaxed text-foreground/85`,children:n})]})}function x({text:e,label:t}){return(0,g.jsx)(`pre`,{"aria-label":t,tabIndex:0,className:`max-h-[420px] overflow-auto rounded-2xl bg-foreground p-4 font-mono text-[12.5px] leading-[1.45] text-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary`,children:e})}function S(){let[e,t]=(0,l.useState)(!1),n=`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary`;async function i(){try{await navigator.clipboard.writeText(d),t(!0),window.setTimeout(()=>t(!1),2e3)}catch{}}return(0,g.jsxs)(`div`,{className:`mx-auto flex w-full max-w-[920px] flex-col gap-5 px-4 pb-12 pt-5 sm:px-6`,children:[(0,g.jsxs)(`header`,{className:`flex flex-col gap-4`,children:[(0,g.jsxs)(r,{to:`/`,className:`inline-flex w-fit items-center gap-1.5 rounded-full border border-border bg-card px-4 py-2 text-xs font-semibold text-muted-foreground shadow-soft transition hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary`,children:[(0,g.jsx)(a,{className:`size-3.5`}),` Back to the game`]}),(0,g.jsxs)(`div`,{children:[(0,g.jsxs)(`p`,{className:`text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground`,children:[u.subject,` · Project No. `,u.projectNo]}),(0,g.jsx)(`h1`,{className:`font-display text-[clamp(26px,6vw,40px)] font-extrabold leading-tight tracking-tight`,children:(0,g.jsx)(`span`,{className:`text-gradient-brand`,children:u.title})})]}),(0,g.jsxs)(`p`,{className:`rounded-2xl border border-primary/25 bg-accent px-4 py-3 text-sm text-accent-foreground`,children:[(0,g.jsx)(`b`,{children:`Please note:`}),` the actual project is the `,(0,g.jsx)(`b`,{children:`C program`}),` on this page (`,(0,g.jsx)(`code`,{className:`font-mono text-[13px]`,children:`rps_game.c`}),`). The website game is only a visual demonstration of the same rules; it is built with web technology and is not the C code.`]}),(0,g.jsx)(`nav`,{"aria-label":`Sections`,className:`flex flex-wrap gap-1.5`,children:v.map(([e,t])=>(0,g.jsx)(`a`,{href:`#${e}`,className:`rounded-full bg-well px-3 py-1.5 text-xs font-semibold text-muted-foreground transition hover:text-primary focus-visible:outline-2 focus-visible:outline-primary`,children:t},e))})]}),(0,g.jsxs)(b,{id:`title`,heading:`A. Project title and introduction`,children:[(0,g.jsx)(`p`,{className:`font-display text-lg font-bold text-foreground`,children:u.title}),u.introduction.map(e=>(0,g.jsx)(`p`,{children:e},e)),(0,g.jsxs)(`div`,{className:`mt-1 rounded-2xl bg-well p-4`,children:[(0,g.jsx)(`h3`,{className:`mb-2 text-xs font-bold uppercase tracking-[0.12em] text-muted-foreground`,children:`Team members (4)`}),(0,g.jsx)(`ol`,{className:`grid gap-1.5 text-sm sm:grid-cols-2`,children:[1,2,3,4].map(e=>(0,g.jsxs)(`li`,{children:[e,`. Name: ______________ \xA0 Roll No: ________`]},e))})]})]}),(0,g.jsxs)(b,{id:`problem`,heading:`B. Problem statement and objectives`,children:[(0,g.jsxs)(`blockquote`,{className:`rounded-2xl bg-tint-sun px-4 py-3 font-semibold text-foreground`,children:[`“`,u.problemStatement,`”`]}),u.problemExplained.map(e=>(0,g.jsx)(`p`,{children:e},e)),(0,g.jsx)(`h3`,{className:`mt-2 font-display text-base font-bold text-foreground`,children:`Objectives`}),(0,g.jsx)(`ol`,{className:`list-decimal space-y-1 pl-5`,children:u.objectives.map(e=>(0,g.jsx)(`li`,{children:e},e))})]}),(0,g.jsx)(b,{id:`algorithm`,heading:`C. Algorithm`,children:(0,g.jsx)(`ol`,{className:`flex flex-col gap-2`,children:u.algorithm.map((e,t)=>(0,g.jsxs)(`li`,{className:`grid grid-cols-[64px_minmax(0,1fr)] gap-3 rounded-2xl bg-well px-3 py-2.5`,children:[(0,g.jsxs)(`span`,{className:`text-xs font-bold uppercase tracking-wider text-primary`,children:[`Step `,t+1]}),(0,g.jsx)(`span`,{children:e})]},t))})}),(0,g.jsxs)(b,{id:`flowchart`,heading:`D. Flowchart`,children:[(0,g.jsx)(`p`,{children:`Rounded boxes are Start/End, slanted boxes are input/output, rectangles are processing steps and diamonds are decisions. The circle “A” means “go back to Display main menu”.`}),(0,g.jsx)(`a`,{href:h,target:`_blank`,rel:`noreferrer`,className:`block overflow-auto rounded-2xl border border-border bg-surface p-2`,children:(0,g.jsx)(`img`,{src:h,alt:`Flowchart of the C program: start, read name, display menu, get and validate option, play a round (get and validate choice, generate computer choice, compare, update scores, display, save record, ask to play again), other options, final summary, end.`,width:1150,height:1215,loading:`lazy`,className:`h-auto w-full min-w-[640px]`})}),(0,g.jsx)(`p`,{className:`text-xs text-muted-foreground`,children:`Tap the flowchart to open it full size.`})]}),(0,g.jsxs)(b,{id:`code`,heading:`E. Complete C source code`,children:[(0,g.jsxs)(`p`,{children:[`This single file is the whole project. Compile it with`,` `,(0,g.jsx)(`code`,{className:`rounded-md bg-well px-1.5 py-0.5 font-mono text-[13px]`,children:`gcc rps_game.c -o rps_game`}),` `,`and run `,(0,g.jsx)(`code`,{className:`rounded-md bg-well px-1.5 py-0.5 font-mono text-[13px]`,children:`./rps_game`}),`.`]}),(0,g.jsxs)(`div`,{className:`flex flex-wrap gap-2`,children:[(0,g.jsxs)(`button`,{type:`button`,onClick:()=>y(d,`rps_game.c`),className:`${n} bg-gradient-primary text-primary-foreground shadow-primary`,children:[(0,g.jsx)(c,{className:`size-3.5`}),` Download rps_game.c`]}),(0,g.jsxs)(`button`,{type:`button`,onClick:i,className:`${n} border border-border bg-surface`,children:[e?(0,g.jsx)(o,{className:`size-3.5`}):(0,g.jsx)(s,{className:`size-3.5`}),e?`Copied`:`Copy code`]})]}),(0,g.jsx)(`div`,{className:`overflow-x-auto rounded-2xl bg-well`,children:(0,g.jsxs)(`table`,{className:`w-full min-w-[520px] text-left text-sm`,children:[(0,g.jsx)(`caption`,{className:`sr-only`,children:`Functions in the program`}),(0,g.jsx)(`thead`,{className:`text-xs uppercase tracking-wider text-muted-foreground`,children:(0,g.jsxs)(`tr`,{children:[(0,g.jsx)(`th`,{className:`px-3 py-2`,children:`Function`}),(0,g.jsx)(`th`,{className:`px-3 py-2`,children:`What it does`})]})}),(0,g.jsx)(`tbody`,{children:u.functions.map(([e,t])=>(0,g.jsxs)(`tr`,{className:`border-t border-border align-top`,children:[(0,g.jsx)(`td`,{className:`px-3 py-2 font-mono text-[13px] font-semibold text-primary`,children:e}),(0,g.jsx)(`td`,{className:`px-3 py-2`,children:t})]},e))})]})}),(0,g.jsx)(x,{text:d,label:`C source code of rps_game.c`}),(0,g.jsx)(`h3`,{className:`mt-2 font-display text-base font-bold text-foreground`,children:`C concepts used`}),(0,g.jsx)(`ul`,{className:`grid gap-2 sm:grid-cols-2`,children:u.concepts.map(([e,t])=>(0,g.jsxs)(`li`,{className:`rounded-2xl bg-well px-3 py-2.5 text-sm`,children:[(0,g.jsx)(`b`,{className:`block text-foreground`,children:e}),t]},e))})]}),(0,g.jsxs)(b,{id:`samples`,heading:`F. Sample input and output`,children:[(0,g.jsx)(`p`,{className:`rounded-2xl bg-draw-soft px-4 py-3 text-sm`,children:u.testNote}),u.testCases.map((e,t)=>(0,g.jsxs)(`article`,{className:`flex flex-col gap-2 rounded-2xl border border-border p-4`,children:[(0,g.jsxs)(`h3`,{className:`font-display text-base font-bold text-foreground`,children:[`Test case `,e.no,`: `,e.title]}),(0,g.jsxs)(`dl`,{className:`grid gap-2 text-sm sm:grid-cols-[110px_minmax(0,1fr)]`,children:[(0,g.jsx)(`dt`,{className:`font-bold text-foreground`,children:`Input`}),(0,g.jsx)(`dd`,{children:e.input}),(0,g.jsx)(`dt`,{className:`font-bold text-foreground`,children:`Expected output`}),(0,g.jsx)(`dd`,{children:e.expected}),(0,g.jsx)(`dt`,{className:`font-bold text-foreground`,children:`Explanation`}),(0,g.jsx)(`dd`,{children:e.explanation})]}),(0,g.jsx)(x,{text:_[t]??``,label:`Program output for test case ${e.no}`})]},e.no))]}),(0,g.jsxs)(b,{id:`result`,heading:`G. Result and conclusion`,children:[(0,g.jsx)(`h3`,{className:`font-display text-base font-bold text-foreground`,children:`Result`}),u.result.map(e=>(0,g.jsx)(`p`,{children:e},e)),(0,g.jsx)(`h3`,{className:`mt-2 font-display text-base font-bold text-foreground`,children:`Conclusion`}),u.conclusion.map(e=>(0,g.jsx)(`p`,{children:e},e))]})]})}export{S as component};