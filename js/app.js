function mostrar(id){
    let secciones =
    document.querySelectorAll("section");
    secciones.forEach(sec => {
        sec.classList.remove("activo");
    });
    document
        .getElementById(id)
        .classList.add("activo");
    if(id === "estadisticas"){
        crearGraficosEstadisticos();
        crearGraficoCuartiles();
        crearGraficoPercentiles();
}
}
/* */
const intervalos = [
    "55-64.99",
    "65-74.99",
    "75-84.99",
    "85-94.99"
];
/*
/*HISTOGRAMA */
const fi = [2, 2, 4, 1];
new Chart(
    document.getElementById("histograma"),
    {
        type: "bar",
        data: {
            labels: intervalos,
            datasets: [{
                label: "Frecuencia",
                data: fi
            }]
        },
        options: {
            responsive: true,
        plugins: {
            title: {
                display: true,
                text: "Histograma de Frecuencias",
                font:{
                    size:24
                }
            },
            legend:{
                labels:{
                    font:{
                        size:16
                    }
                }
            }
        }
    }
    }
);
const marcas = [60,70,80,90];

/*POLIGONOO DE FRECUENCIASSSSS XD */

new Chart(
    document.getElementById("poligono"),
    {
        type: "line",
        data: {
            labels: marcas,
            datasets: [{
                label: "Frecuencia",
                data: fi,
                tension: 0.3
            }]
        },
        options: {
            responsive: true,
            plugins: {
                title: {
                    display: true,
                    text: "Polígono de Frecuencias"
                }
            }
        }
    }
);

/*OJIVA */
const Fi = [2,4,8,9];

const limites = [
    "64.99",
    "74.99",
    "84.99",
    "94.99"
];

new Chart(
    document.getElementById("ojiva"),
    {
        type: "line",
        data: {
            labels: limites,
            datasets: [{
                label: "Frecuencia Acumulada",
                data: Fi,
                tension: 0.3
            }]
        },
        options: {
            responsive: true,
            plugins: {
                title: {
                    display: true,
                    text: "Ojiva"
                }
            }
        }
    }
);

//centralidad
let estadisticasCreadas = false;
function crearGraficosEstadisticos(){
        if(estadisticasCreadas) return;

    estadisticasCreadas = true;
    const departamentos = [
    "Potosí",
    "Chuquisaca",
    "La Paz",
    "Beni",
    "Oruro",
    "Cochabamba",
    "Tarija",
    "Pando",
    "Santa Cruz"
];

const datosOrdenados = [
    58.59,
    64.31,
    68.85,
    69.02,
    76.13,
    77.19,
    78.38,
    83.42,
    87.02
];

new Chart(
document.getElementById("graficoCentralizacion"),
{
    type:"line",

    data:{
        labels: departamentos,

        datasets:[

        {
            label:"Acceso a Internet (%)",
            data: datosOrdenados,
            tension:0.3
        },

        {
            label:"Media (73.66%)",
            data: Array(9).fill(73.66),
            borderDash:[10,5],
            pointRadius:0
        },

        {
            label:"Mediana (76.13%)",
            data: Array(9).fill(76.13),
            borderDash:[5,5],
            pointRadius:0
        }

        ]
    },

    options:{
        responsive:true,

        plugins:{
            title:{
                display:true,
                text:"Ubicación de la Media y Mediana"
            }
        }
    }
});
//dispersion
new Chart(
document.getElementById("graficoDispersion"),
{
    type:"line",

    data:{
        labels: departamentos,

        datasets:[

{
    label:"Acceso a Internet (%)",
    data: datosOrdenados,
    tension:0.3,
    borderWidth:4,
    pointRadius:6
},

{
    label:"Media",
    data:Array(9).fill(73.66),
    borderWidth:4,
    pointRadius:0
},

{
    label:"Límite Inferior (μ - σ)",
    data:Array(9).fill(64.48),
    borderDash:[10,5],
    borderWidth:2,
    pointRadius:0
},

{
    label:"Límite Superior (μ + σ)",
    data:Array(9).fill(82.84),
    borderDash:[10,5],
    borderWidth:2,
    pointRadius:0
}

]
    },

    options:{
        responsive:true,

        plugins:{
            title:{
                display:true,
                text:"Dispersión respecto a la Media"
            }
        }
    }
});

}
// cuaartiles :
let cuartilesCreado = false;

function crearGraficoCuartiles(){

    if(cuartilesCreado) return;

    cuartilesCreado = true;

    new Chart(
    document.getElementById("boxplot"),
    {
        type:"line",

        data:{

            labels:[
                "Min",
                "Q1/P25",
                "Q2/P50",
                "Q3/P75",
                "P90",
                "Max"
            ],

            datasets:[{

                label:"Posición (%)",

                data:[
                    58.59,
                    68.85,
                    76.13,
                    78.38,
                    85.58,
                    87.02
                ],

                pointRadius:8,
                tension:0.2

            }]
        },

        options:{

            responsive:true,

            scales:{
                y:{
                    min:55,
                    max:90
                }
            },

            plugins:{

                title:{
                    display:true,
                    text:"Distribución mediante Cuartiles y Percentiles"
                }

            }

        }

    });

}
let percentilesCreado = false;

function crearGraficoPercentiles(){

    if(percentilesCreado) return;

    percentilesCreado = true;

new Chart(
document.getElementById("percentiles"),
{
    type:"line",

    data:{
        labels:["P25","P50","P75","P90"],

        datasets:[{
            label:"Percentiles (%)",

            data:[
                68.85,
                76.13,
                78.38,
                85.58
            ],

            pointRadius:8,
            tension:0.2
        }]
    },

    options:{
        responsive:true,

        plugins:{
            title:{
                display:true,
                text:"Ubicación de los Percentiles"
            }
        },

        scales:{
            y:{
                min:50,
                max:90
            }
        }
    }
});
}