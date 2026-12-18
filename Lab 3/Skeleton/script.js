
const header = document.getElementById('header')
const title = document.getElementById('title')
const excerpt = document.getElementById('excerpt')
const profile_img = document.getElementById('profile_img')
const name = document.getElementById('name')
const date = document.getElementById('date')

const animated_bgs = document.querySelectorAll('.animated-bg')
const animated_bg_texts = document.querySelectorAll('.animated-bg-text')

setTimeout(getData, 2500)

function getData() {
    header.innerHTML = '<img src="Download 5.jpg" alt="Card image" />'

    title.innerHTML = 'Web Technologies Lab'

    excerpt.innerHTML = 'Exploring HTML, CSS and JavaScript through practical exercises in web development.'

    profile_img.innerHTML = '<img src="Download 6.jpg" alt="Profile picture" />'

    name.innerHTML = 'Sampreeti'

    date.innerHTML = 'Dec 18, 2026'

    animated_bgs.forEach((bg) => bg.classList.remove('animated-bg'))

    animated_bg_texts.forEach((bg) => bg.classList.remove('animated-bg-text'))
}
