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
        for(let row = 0; row < board.length;  row++){
            rows[`${row}`] = new Set();
            for(let col = 0; col < board[row].length; col++){
                const value = board[row][col];
                if(value === ".") //empty element
                    continue;
                if(!Object.hasOwn(cols, `${col}`))    //check if column set exits
                    cols[`${col}`] = new Set();
                if(rows[row].has(value) || cols[`${col}`].has(value))  //check if element is in column or row set
                    return false

                //Calculate the grid the coordinates are positioned in
                const gridInex = Math.floor(row/3) * 3 + Math.floor(col/3); 
                if(!Object.hasOwn(grids, gridInex)) //If grid tracker has not yet been created for grid, make it.
                    grids[gridInex] = new Set();

                
                if(grids[gridInex].has(value))  //Checks if value is in grid
                    return false;
                
                rows[`${row}`].add(value);
                cols[`${col}`].add(value);
                grids[gridInex].add(value)
            }
        }
        return true;
    }
}
