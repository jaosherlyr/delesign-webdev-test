const contentSlider = document.querySelector('.content-slider');
const sliderLeft = contentSlider.querySelector('.slider.left');
const sliderRight = contentSlider.querySelector('.slider.right');
const scrollWrapper = contentSlider.querySelector('.scroll-wrapper');
const cards = Array.from(scrollWrapper.querySelectorAll('.card-wrapper'));
const firstLeft = scrollWrapper.getBoundingClientRect().left;

let cardWidth = 0;
let nextLeft = 0;

for (const card of cards) {
    const { width } = card.getBoundingClientRect();

    if (cardWidth === 0) cardWidth = width + 2;

    card.style.left = `${nextLeft}px`;
    card.style.width = `${width}px`;

    nextLeft += cardWidth;
}

/* APPEND AND PREPEND ALL TO HAVE 2 MORE SETS FOR THE INFINITE SCROLLING */

// APPEND ALL
let last_left = parseFloat(cards[cards.length-1].style.left);
for (card of cards) {
    last_left += cardWidth;
    const clone = card.cloneNode(true);
    clone.style.left = `${last_left}px`;
    scrollWrapper.append(clone);
}

// PREPEND ALL
let first_left = parseFloat(cards[0].style.left);
for (card of cards.reverse()) {
    first_left -= cardWidth;
    const clone = card.cloneNode(true);
    clone.style.left = `${first_left}px`;
    scrollWrapper.prepend(clone);
}

function enableSliders() {
    // INTENDED FOR NON-LOOPING SCROLLS
    const cards = Array.from(scrollWrapper.querySelectorAll('.card-wrapper'));

    const wrapper_left = 0;
    const wrapper_right = scrollWrapper.clientWidth;

    let checkedLeft = false;
    let checkedRight = false;

    sliderLeft.style.opacity = 0;
    sliderRight.style.opacity = 0;

    const card_first_left = parseFloat(cards[0].style.left);
    const card_last_right = parseFloat(cards[cards.length - 1].style.left) + cardWidth;

    if (card_first_left < wrapper_left) sliderLeft.style.opacity = 1;
    if (card_last_right > wrapper_right) sliderRight.style.opacity = 1;
}

enableSliders();

function slideRight(){
    const scrollWrapper = contentSlider.querySelector('.scroll-wrapper');
    const cards = Array.from(scrollWrapper.querySelectorAll('.card-wrapper'));

    if (+sliderRight.style.opacity === 0) return;

    for (card of cards) {
        card.style.left = `${parseFloat(card.style.left) - cardWidth}px`;
    }

    // MOVE FIRST TO LAST ITEM FOR THE INFINITE SCROLLING
    const last_left = parseFloat(cards[cards.length-1].style.left);
    cards[0].style.left = `${last_left + cardWidth}px`;
    scrollWrapper.append(cards[0]);

    enableSliders();
}

function slideLeft(){
    const scrollWrapper = contentSlider.querySelector('.scroll-wrapper');
    const cards = Array.from(scrollWrapper.querySelectorAll('.card-wrapper'));

    if (+sliderLeft.style.opacity === 0) return;

    for (card of cards) {
        card.style.left = `${parseFloat(card.style.left) + cardWidth}px`;
    }

    // MOVE LAST TO FIRST ITEM FOR THE INFINITE SCROLLING
    const first_left = parseFloat(cards[0].style.left);
    cards[cards.length-1].style.left = `${first_left - cardWidth}px`;
    scrollWrapper.prepend(cards[cards.length-1]);

    enableSliders();
}