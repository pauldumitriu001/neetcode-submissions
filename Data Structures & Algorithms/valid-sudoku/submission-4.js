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
                const value = board[i][j];
                if(value === ".") //empty element
                    continue;
                if(!Object.hasOwn(cols, `${j}`))    //check if column set exits
                    cols[`${j}`] = new Set();
                if(rows[i].has(value) || cols[`${j}`].has(value))  //check if element is in column or row set
                    return false
                const gridInex = Math.floor(i/3) * 3 + Math.floor(j/3);
                if(!Object.hasOwn(grids, gridInex))
                    grids[gridInex] = new Set();
                if(grids[gridInex].has(value))
                    return false;
                
                rows[`${i}`].add(value);
                cols[`${j}`].add(value);
                grids[gridInex].add(value)
            }
        }

        // //assemble the grid tracker
        // for(let i = 0; i < board.length; i+=3){
        //     for(let j = 0; j < board[i].length; j+=3){
        //         grids[`${i}${j}`] = new Set();

        //         //Check if next 3 rows and 3 columns (the grid) have 0, or 1 occurence of the element
        //         for(let ii = i; ii < i+3; ii++){
        //             for(let jj = j; jj < j+3; jj++){
        //                 const value = board[ii][jj];
        //                 if(value === ".") 
        //                     continue;
        //                 if(grids[`${i}${j}`].has(value))
        //                     return false;
        //                 grids[`${i}${j}`].add(value)
        //             }
        //         }
        //     }
        // }

        return true;
    }
}
