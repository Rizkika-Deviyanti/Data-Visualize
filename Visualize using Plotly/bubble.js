BUBBLE =document.getElementById('bubble');

var data = [{
    // Data pada plot untuk absis-x dan ordinat-y
    x: [2400, 3800, 5200, 4600, 3000, 4000, 5500, 2700, 4900, 3200],
    y: [700, 760, 800, 780, 730, 750, 850, 720, 795, 745],
    mode: 'markers',
    text: ['Medan', 'Semarang', 'Jayapura', 'Surabaya', 'Banjarmasin', 'Denpasar', 'Sabang', 'Bogor', 'Palu', 'Palembang'],
    marker: {
        color: ['red', 'blue', 'green', 'brown', 'purple', 'cyan', 'magenta', 'gold', 'gray', 'black'],
        size: [92, 100, 105, 102, 96, 98, 111, 94, 104, 98], // Ukuran bubble berdasarkan persentase pendapatan
        sizemode: 'area', // Ukuran bubble berdasarkan luasnya
    }
}];

var layout = {font: {size: 18}, title:{text: 'Pendapatan Berdasarkan Produksi Perikanan di Beberapa Kota Indonesia'},
    xaxis: {title:  'Jumlah Produksi (Ton)'}, // Judul di sumbu X
    yaxis: {title: 'Pendapatan (Juta)'}, // Judul di sumbu Y
};
var config = {responsive: true};
Plotly.newPlot(BUBBLE, data, layout, config);