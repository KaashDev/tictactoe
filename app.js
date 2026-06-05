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