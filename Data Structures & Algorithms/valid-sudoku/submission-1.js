class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board) {
        const rows = {};  //tracking rows
        const cols = {};  //tracking columns
        const grids = {};   //tracking grids

        //checking columns and rows
        for(let i = 0; i < board.length;  i++){
            rows[`${i}`] = new Set();
            for(let j = 0; j < board[i].length; j++){
                if(board[i][j] === ".") //empty element
                    continue;
                if(!Object.hasOwn(cols, `${j}`))    //check if column set exits
                    cols[`${j}`] = new Set();
                if(cols[`${j}`].has(board[i][j]))  //check if element is in column set
                    return false
                if(rows[i].has(board[i][j]))         //check if element is in row set
                    return false;

                rows[`${i}`].add(board[i][j]);
                cols[`${j}`].add(board[i][j]);
            }
        }

        //assemble the grid tracker
        for(let i = 0; i < board.length; i+=3){
            for(let j = 0; j < board[i].length; j+=3){
                grids[`${i}${j}`] = new Set();

                //Check if next 3 rows and 3 columns (the grid) have 0, or 1 occurence of the element
                for(let ii = i; ii < i+3; ii++){
                    for(let jj = j; jj < j+3; jj++){
                        if(board[ii][jj] === ".") 
                            continue;
                        if(grids[`${i}${j}`].has(board[ii][jj]))
                            return false;
                        grids[`${i}${j}`].add(board[ii][jj])
                    }
                }
            }
        }

        console.log(grids)
        return true;
    }
}
