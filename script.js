// Gráfica Películas
function printGraph(dataset) {
  const listFilm = []
  const listYear = []

  dataset.forEach((element) => {
    listFilm.push(element.title)
    listYear.push(parseInt(element.release_date.slice(0, 4)))
  });

  var data = {
    labels: listFilm,
    series: [listYear]
  }
  var options = {
       width: 800,
      height: 200,
      fullWidth: true,
      chartPadding: {
      right: 40
    }
  };
  new Chartist.Line(".pelis", data, options);
}

async function getFilms() {
  const response = await fetch("https://swapi.info/api/films")
  const data = await response.json()
  printGraph(data)

}
getFilms()

// Gráfica Personajes
function printPerson(dataset) {

  dataset = dataset.slice(0, 10)

  const listPers = []
  const listPeli = []
  
  dataset.forEach((element) => {
    listPers.push(element.name)
    listPeli.push(element.films.length)
  })

  var data = {
    labels: listPers,
    series: [listPeli]
  }
    var options = {
      width: 1200,
      height: 200,
      fullWidth: true,
      chartPadding: {
      right: 40
    },
  }
  new Chartist.Line(".personajes", data, options);
}

async function getPerson() {
  const response = await fetch("https://swapi.info/api/people")
  const data = await response.json()
  printPerson(data)
}
getPerson()