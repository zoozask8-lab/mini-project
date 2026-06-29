let  btn = document.querySelector('#btn');
let uotPut = document.querySelector('#outPut');
let qoute = 
[
    "I am really blessed to have you in my life. I love you so much, sweetheart! Loveadvice blog",
    "I have fallen in love many times. But every time, it was with you ❤️",
    "I find myself smiling for no reason, and then I realize there is a reason. It’s you ",
    "Your heart is so full of love and I’m lucky enough to find a place there. Love you, honey.",
    "Smile, sweetheart. Seeing you happy is my favorite part of every day 😊",
    "The whole world may turn upside down, but even that wouldn’t change my love for you. You are everything to me ❤️",
    "If there’s one thing in this world I’m afraid to lose, it’s you. I am so in love with you that I can’t afford to lose you!",
    "Everything feels empty when you are not around, but our love is what keeps me going. Miss you, babe. Loveadvice blog",
    "I never knew what real love was until I met you. You taught me how to love, care, and be a better person. Now I feel like I have everything I need. I love you so much, and I’m so thankful for everything. May this go on forever.",
    "When someone asks me if I have something in my life worth fighting for, I think of your face right away. I would fight alone and win a war just for you. You make me want to live. I love you so much!",
    "Life without you is impossible. Life after you is unimaginable. Even after death, I want our souls to be reunited!",
    "You are just so beautiful, both inside and outside. I must be so lucky that I could find you in this big world and make you mine.",
    "Every second of being with you is precious to me. Your hugs and kisses melt my worries away! That’s how I know I can never live without you! I love you ❤️ Loveadvice blog"
];

btn.addEventListener('click', () => {
    let randomQoute = qoute[Math.floor(Math.random() * qoute.length)]
    outPut.innerHTML = randomQoute
})






