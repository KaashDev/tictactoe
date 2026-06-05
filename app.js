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

    return { getBoard, selectCell, printBoard, }
}

function Cell(){
    let value = " ";

    const addToken = (player) =>{
        value = player;
    }

    const getValue = () => value;

    return {addToken, getValue, }
}

function GameController(playerOneName = "Player 1", playerTwoName = "Player 2"){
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

        switchActivePlayer();
        printNewRound();
    }

    const winGame = () =>{

    }

    printNewRound();

    return { playRound, getActivePlayer, getBoard:board.getBoard, }
}

const game = GameController();