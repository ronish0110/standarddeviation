let tableBox = document.getElementsByClassName("input-table")[0];

function calculateData(n,xf,xf2){
    let mean = xf/n;
    standard_dev = Math.sqrt([xf2/n]-(mean*mean))
    document.getElementsByClassName("show-result")[0].innerHTML = `Your mean is ${mean} and std dev is ${standard_dev}`;
}

function fillTable() {
    let values = Array.from(document.getElementsByClassName("x"));
    let frequency = Array.from(document.getElementsByClassName("f"));
    let n = values.length - 1;
    let xsum = 0;
    let x2sum = 0;
    let N = 0;
    for (let i=0;i<= n;i++){
        N += Number(frequency[i].value);
        let fx = values[i].value * frequency[i].value;
        tableBox.rows[i + 1].cells[2].innerHTML = fx;
        xsum += fx;
        let fx2 = values[i].value * values[i].value * frequency[i].value;
        tableBox.rows[i + 1].cells[3].innerHTML = fx2;
        x2sum += fx2;
    }
    tableBox.rows[n+2].cells[1].innerHTML = N;
    tableBox.rows[n+2].cells[2].innerHTML = xsum;
    tableBox.rows[n+2].cells[3].innerHTML = x2sum;
    calculateData(N,xsum,x2sum);
}


function createTableInputs() {
    let numberOfItems = Number(document.getElementsByClassName("number-of-data")[0].value);
    tableBox.innerHTML = "";
    n = numberOfItems+1;
    let row1 = tableBox.insertRow(0);
    let cell1 = row1.insertCell(0);
    let cell2 = row1.insertCell(1);
    let cell3 = row1.insertCell(2);
    let cell4 = row1.insertCell(3);

    cell1.innerHTML = "x";
    cell2.innerHTML = "f";
    cell3.innerHTML = "fx";
    cell4.innerHTML = "fx^2";

    while (numberOfItems != 0){
        let row = tableBox.insertRow(n - numberOfItems);
        numberOfItems--;
        let cell1 = row.insertCell(0);
        let cell2 = row.insertCell(1);
        let cell3 = row.insertCell(2);
        let cell4 = row.insertCell(3);
        cell1.innerHTML = "<input value='1' class='x'>"
        cell2.innerHTML = "<input value='1' class='f'>"
    }
    let row5 = tableBox.insertRow(n);
    row5.insertCell(0);
    row5.insertCell(1);
    row5.insertCell(2);
    row5.insertCell(3);

}
