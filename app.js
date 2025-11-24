const express = require('express')
const axios = require('axios')

const app = express()

app.set('view engine', 'ejs')
app.set('views', __dirname)
app.use(express.static(__dirname))

const planets = [
  {
    id: 'mercury',
    name: 'Mercury',
    order: 1,
    type: 'Terrestrial',
    yearLength: '88 Earth days',
    radius: '2,440 km',
    moons: 0,
    summary: 'Small, rocky, closest to the Sun with big swings in temperature.'
  },
  {
    id: 'venus',
    name: 'Venus',
    order: 2,
    type: 'Terrestrial',
    yearLength: '225 Earth days',
    radius: '6,052 km',
    moons: 0,
    summary: 'Similar size to Earth with a thick, hot atmosphere and strong greenhouse effect.'
  },
  {
    id: 'earth',
    name: 'Earth',
    order: 3,
    type: 'Terrestrial',
    yearLength: '365 Earth days',
    radius: '6,371 km',
    moons: 1,
    summary: 'Our home planet with liquid water on the surface and one large moon.'
  },
  {
    id: 'mars',
    name: 'Mars',
    order: 4,
    type: 'Terrestrial',
    yearLength: '687 Earth days',
    radius: '3,390 km',
    moons: 2,
    summary: 'Cold, dusty world with a thin atmosphere and signs of ancient water.'
  },
  {
    id: 'jupiter',
    name: 'Jupiter',
    order: 5,
    type: 'Gas giant',
    yearLength: '12 Earth years',
    radius: '69,911 km',
    moons: 95,
    summary: 'Largest planet with strong storms like the Great Red Spot and many moons.'
  },
  {
    id: 'saturn',
    name: 'Saturn',
    order: 6,
    type: 'Gas giant',
    yearLength: '29 Earth years',
    radius: '58,232 km',
    moons: 146,
    summary: 'Known for its bright ring system and many icy moons.'
  },
  {
    id: 'uranus',
    name: 'Uranus',
    order: 7,
    type: 'Ice giant',
    yearLength: '84 Earth years',
    radius: '25,362 km',
    moons: 28,
    summary: 'Ice giant that rotates on its side with a faint ring system.'
  },
  {
    id: 'neptune',
    name: 'Neptune',
    order: 8,
    type: 'Ice giant',
    yearLength: '165 Earth years',
    radius: '24,622 km',
    moons: 16,
    summary: 'Distant, windy ice giant with fast storms and a deep blue color.'
  }
]

const backgrounds = [
  'https://images.pexels.com/photos/2150/sky-space-dark-galaxy.jpg',
  'https://images.pexels.com/photos/572897/pexels-photo-572897.jpeg',
  'https://images.pexels.com/photos/87009/earth-space-night-nasa-87009.jpeg',
  'https://images.pexels.com/photos/796206/pexels-photo-796206.jpeg',
  'https://images.pexels.com/photos/220201/pexels-photo-220201.jpeg'
]

app.get('/', (req, res) => {
  const backgroundImage = backgrounds[Math.floor(Math.random() * backgrounds.length)]
  res.render('index', { title: 'Home', planets, backgroundImage })
})

app.get('/planets/:id', (req, res) => {
  const planet = planets.find(p => p.id === req.params.id.toLowerCase())
  if (!planet) {
    return res.status(404).send('Planet not found')
  }
  res.render('planet', { title: planet.name, planets, planet, backgroundImage: null })
})

app.get('/nasa', async (req, res) => {
  const url = 'https://api.nasa.gov/planetary/apod?api_key=9mUzIkhlZCZaOoMfspg7jMmwZCZ4LiRHtkgkambD&date=2024-11-14'
  try {
    const response = await axios.get(url)
    const data = response.data
    res.render('nasa', { title: 'NASA POD', planets, pod: data, backgroundImage: null })
  } catch (e) {
    res.render('nasa', { title: 'NASA POD', planets, pod: null, backgroundImage: null })
  }
})

const port = process.env.PORT || 3000
app.listen(port, () => {
  console.log(`Server running on port ${port}`)
})
