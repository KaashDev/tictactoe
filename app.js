// Board with 3 rows and 3 columns - 2d array
function GameBoard(){
    const rows = 3;
    const columns = 3;
    const board = [];

    for(let i = 0; i < rows; i++){
        board[i] = [];
        for(let j = 0; j < columns; j++){
            board[i].push(Cell());
        }
    }

    const getBoard = () => board;

    const selectCell = (row, column, player) =>{
        board[row][column].addToken(player);
    }

    const printBoard = () =>{
        const boardWithCellValues = board.map((row) =>
        row.map((cell) => cell.getValue())
        );
        console.log(boardWithCellValues);
    }

    const resetBoard = () =>{
        for(let i = 0; i < rows; i++){
        for(let j = 0; j < columns; j++){
            board[i][j].addToken(" ");
        }
    }
    }

    return { getBoard, selectCell, printBoard, resetBoard, }
}

function Cell(){
    let value = " ";

    const addToken = (player) =>{
        value = player;
    }

    const getValue = () => value;

    return {addToken, getValue, }
}

function GameController(playerOneName = "Player 1 (O)", playerTwoName = "Player 2 (X)"){
    const board = GameBoard();

    const players = [
        {
            name:playerOneName,
            token: "O"
        },
        {
            name:playerTwoName,
            token: "X"
        }        
    ]

    const getPlayers = () => players;

    let activePlayer = players[0];
    const getActivePlayer = () => activePlayer;

    const switchActivePlayer = () =>{
        activePlayer = activePlayer === players[0] ? players[1] : players[0];
    }

    const printNewRound = () =>{
        board.printBoard();
        console.log(`${getActivePlayer().name}'s turn`);
    }

    const playRound = (row, column) =>{
        console.log(`Placing ${getActivePlayer().name}'s token into row: ${row} column: ${column}`);
        board.selectCell(row, column, getActivePlayer().token);

        const gameState = checkWinner();
        if(gameState === "draw"){
            console.log("DRAW");
            return;
        } else if(gameState !== null){
            console.log(`${getActivePlayer().name} won`);
            return;
        }
        switchActivePlayer();
        printNewRound();
    }

    const checkWinner = () =>{

        const b = board.getBoard().map((row) =>
        row.map((cell) => cell.getValue())
        );

        const lines = [
            //Rows
            b[0], b[1], b[2],

            //Columns
            [b[0][0], b[1][0], b[2][0]], 
            [b[0][1], b[1][1], b[2][1]], 
            [b[0][2], b[1][2], b[2][2]],

            //Diagonals  
            [b[0][0], b[1][1], b[2][2]], 
            [b[0][2], b[1][1], b[2][0]],
        ]

        for(const line of lines){
            if(line[0] === " ") continue;
            const win = line.every(cell => cell === line[0]);
            if(win) return line[0];
        }

        const getAvailableCells = board.getBoard().flat().filter((cell) => cell.getValue() === " ");
        
        if(getAvailableCells.length){
            return null;
        } else {
            return "draw";
        }
    }

    const resetGame = () => {
        board.resetBoard();
        activePlayer = players[0];
    }

    printNewRound();

    return { playRound, getActivePlayer, getBoard:board.getBoard, checkWinner, getPlayers, resetGame, }
}

function ScreenController() {
    const game = GameController();
    const gameBoard = document.querySelector(".game-board");

    for(let i = 0; i < 3; i++){
        for(let j = 0; j < 3; j++){
            const gameCell = document.createElement("div");
            gameCell.classList.add("game-cell");
            gameCell.setAttribute("data-column", j);
            gameCell.setAttribute("data-row", i);
            gameCell.addEventListener("click", clickHandler);
            gameBoard.appendChild(gameCell);
        }
    }

    function clickHandler(e){
        const selectedRow = parseInt(e.target.dataset.row);
        const selectedColumn = parseInt(e.target.dataset.column);
        const stillPlaying = game.checkWinner() === null ? true : false ;

        if(game.getBoard()[selectedRow][selectedColumn].getValue() === " " && stillPlaying){
            game.playRound(selectedRow, selectedColumn);
            updateScreen();
        }
    }

    const updateScreen = () =>{
        const board = game.getBoard().flat();
        const activePlayer = game.getActivePlayer();
        const gameStateText = document.querySelector(".game-state-text");

        const winner = game.checkWinner();
        if(winner === null){
            gameStateText.textContent = `${activePlayer.name}'s turn`;
        }
        else if(winner === "draw"){
            gameStateText.textContent = winner;
        }
        else{
            gameStateText.textContent = `${game.getPlayers().find(player => player.token === winner).name} wins`;
            gameStateText.classList.add("greenfn");
        }
        

        const gameCells = document.querySelectorAll(".game-cell");
        for(let i = 0; i < 9; i++){
            gameCells[i].textContent = board[i].getValue(); 
        }
    }

    const reset = document.querySelector(".reset");
    reset.addEventListener("click", () =>{
        game.resetGame();
        updateScreen();
        const gameStateText = document.querySelector(".game-state-text");
        gameStateText.classList.remove("greenfn");
    });

    updateScreen();
}

const screenController = ScreenController();

