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

                //Calculate the grid the coordinates are positioned in
                const gridInex = Math.floor(i/3) * 3 + Math.floor(j/3); 
                if(!Object.hasOwn(grids, gridInex)) //If grid tracker has not yet been created for grid, make it.
                    grids[gridInex] = new Set();

                
                if(grids[gridInex].has(value))  //Checks if value is in grid
                    return false;
                
                rows[`${i}`].add(value);
                cols[`${j}`].add(value);
                grids[gridInex].add(value)
            }
        }
        return true;
    }
}
