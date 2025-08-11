BAR = document.getElementById('barplot');
// Data pada plot untuk absis-x dan ordinat-y
var data = [{
    x: ['Medan', 'Semarang', 'Jayapura', 'Surabaya', 'Banjarmasin', 'Denpasar', 'Sabang', 'Bogor', 'Palu', 'Palembang'],
    y: [1585, 2880, 4000, 3650, 2135, 3200, 4700, 1685, 3740, 2690],
    type: 'bar',
    marker: {
        color: ['red', 'blue', 'green', 'brown', 'purple', 'cyan', 'magenta', 'gold', 'gray', 'black'], // Warna tiap bar
    }
}];
var layout = {font: {size: 18}, title:{text: 'Jumlah Nelayan di Beberapa Kota Indonesia'},
    xaxis: {title:  'Nama Kota'}, // Judul di sumbu X
    yaxis: {title: 'Jumlah Nelayan'}, // Judul di sumbu Y
};
var config = {responsive: true};
Plotly.newPlot(BAR, data, layout, config); // Method untuk memanggil fungsi plot