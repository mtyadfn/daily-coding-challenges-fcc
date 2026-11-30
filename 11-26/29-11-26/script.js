function getNextLocation(matrix) {
    let previousLocation = [];
    let currentLocation =[];
    let nextLocation = [];

    for(let i = 0; i < matrix.length; i++){
        for(let j = 0; j < matrix[i].length; j++){
            if(matrix[i][j] === 1){
                previousLocation = [i,j];
            } else if(matrix[i][j] === 2){
                currentLocation = [i,j];
            }
        }
    }

    let rowDetermined = currentLocation[0] - previousLocation[0];
    let columnDetermined = currentLocation[1] - previousLocation[1];
    nextLocation = [(currentLocation[0] + rowDetermined), (currentLocation[1] + columnDetermined)];

    if(nextLocation[0] < 0 || nextLocation[0] >= matrix.length){
        nextLocation[0] = currentLocation[0] - rowDetermined;
    }

    if(nextLocation[1] < 0 || nextLocation[1] >= matrix[currentLocation[0]].length){
        nextLocation[1] = currentLocation[1] - columnDetermined;
    }

    return nextLocation;
}