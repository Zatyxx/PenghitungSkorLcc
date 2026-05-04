//inisiasi

const teams = ['A', 'B', 'C', 'D'];

teams.forEach(teamLomba => {
    let score = 0;
    const tambah50 = document.getElementById(`plus50${teamLomba}`);
    const tambah100 = document.getElementById(`plus100${teamLomba}`);
    const minus50 = document.getElementById(`min50${teamLomba}`);
    const minus100 = document.getElementById(`min100${teamLomba}`);
    const reset = document.getElementById(`reset${teamLomba}`);
    const display = document.getElementById(`display${teamLomba}`);
    const setDisplay = () => {
        display.textContent = score;
    }
    
    tambah50.addEventListener('click', () => {
        skor =+ 50;
        setDisplay();
    });
    
    tambah100.addEventListener('click', () => {
        skor =+ 100;
        setDisplay();
    });

    minus50.addEventListener('click', () => {
        skor =- 50;
        setDisplay();
    });

    minus100.addEventListener('click', () => {
        skor =- 50;
        setDisplay();
    });

    reset.addEventListener('click', () => {
        skor = 0;
        setDisplay();
    });
    

});